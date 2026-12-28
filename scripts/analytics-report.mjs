import pg from "pg";

const daysRaw = process.argv[2] ?? "30";
const days = Number.parseInt(daysRaw, 10);
if (!Number.isFinite(days) || days < 1 || days > 3650) {
  console.error("Usage: node scripts/analytics-report.mjs [days]");
  process.exit(1);
}

const url = process.env.DATABASE_URL?.trim() ?? "";
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL_UNPOOLED?.trim() || url,
});

function printSection(title, rows, columns) {
  console.log(`\n${title}`);
  console.log("-".repeat(title.length));
  if (rows.length === 0) {
    console.log("(none)");
    return;
  }
  const widths = columns.map((column) =>
    Math.max(column.label.length, ...rows.map((row) => String(row[column.key] ?? "").length)),
  );
  console.log(columns.map((column, index) => column.label.padEnd(widths[index])).join("  "));
  for (const row of rows) {
    console.log(columns.map((column, index) => String(row[column.key] ?? "").padEnd(widths[index])).join("  "));
  }
}

await client.connect();
try {
  const table = await client.query("select to_regclass('public.page_events') as name");
  if (!table.rows[0]?.name) {
    console.error("page_events table is not present yet. Run scripts/migrate.mjs first.");
    process.exit(1);
  }

  const totals = await client.query(
    `select
       count(*) filter (where event_type = 'page_view')::int as page_views,
       count(*) filter (where event_type <> 'page_view')::int as conversions,
       count(*)::int as events
     from page_events
     where created_at >= now() - ($1::int * interval '1 day')`,
    [days],
  );

  console.log(`Anaxa analytics — last ${days} day${days === 1 ? "" : "s"}`);
  console.log(
    `Events: ${totals.rows[0].events}  ·  Page views: ${totals.rows[0].page_views}  ·  Conversions: ${totals.rows[0].conversions}`,
  );

  const byPath = await client.query(
    `select path, count(*)::int as views
     from page_events
     where event_type = 'page_view' and created_at >= now() - ($1::int * interval '1 day')
     group by path
     order by views desc, path asc`,
    [days],
  );
  printSection("Page views by path", byPath.rows, [
    { key: "path", label: "Path" },
    { key: "views", label: "Views" },
  ]);

  const referrers = await client.query(
    `select coalesce(referrer_host, '(direct / internal)') as referrer, count(*)::int as views
     from page_events
     where event_type = 'page_view' and created_at >= now() - ($1::int * interval '1 day')
     group by 1
     order by views desc, referrer asc
     limit 25`,
    [days],
  );
  printSection("Top referrers", referrers.rows, [
    { key: "referrer", label: "Referrer" },
    { key: "views", label: "Views" },
  ]);

  const utm = await client.query(
    `select
       coalesce(utm_source, '(none)') as source,
       coalesce(utm_medium, '(none)') as medium,
       coalesce(utm_campaign, '(none)') as campaign,
       coalesce(utm_content, '(none)') as content,
       count(*) filter (where event_type = 'page_view')::int as views,
       count(*) filter (where event_type <> 'page_view')::int as conversions
     from page_events
     where created_at >= now() - ($1::int * interval '1 day')
     group by 1, 2, 3, 4
     order by views desc, conversions desc, source, campaign
     limit 50`,
    [days],
  );
  printSection("UTM performance", utm.rows, [
    { key: "source", label: "Source" },
    { key: "medium", label: "Medium" },
    { key: "campaign", label: "Campaign" },
    { key: "content", label: "Content" },
    { key: "views", label: "Views" },
    { key: "conversions", label: "Conv." },
  ]);

  const conversions = await client.query(
    `select event_type, count(*)::int as count
     from page_events
     where event_type <> 'page_view' and created_at >= now() - ($1::int * interval '1 day')
     group by event_type
     order by count desc, event_type asc`,
    [days],
  );
  printSection("Conversion CTA clicks and assessment submissions", conversions.rows, [
    { key: "event_type", label: "Event" },
    { key: "count", label: "Count" },
  ]);
} finally {
  await client.end();
}
