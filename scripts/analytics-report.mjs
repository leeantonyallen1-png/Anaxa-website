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

  const customerFilter = "coalesce(utm_source, '') <> 'qa_live_deploy'";
  const qaFilter = "utm_source = 'qa_live_deploy'";

  const totals = await client.query(
    `select
       count(*) filter (where event_type = 'page_view')::int as page_views,
       count(*) filter (where event_type <> 'page_view')::int as conversions,
       count(*)::int as events
     from page_events
     where created_at >= now() - ($1::int * interval '1 day')
       and ${customerFilter}`,
    [days],
  );

  console.log(`Anaxa analytics — last ${days} day${days === 1 ? "" : "s"}`);
  console.log("Customer metrics exclude utm_source=qa_live_deploy. QA traffic is reported separately.");
  console.log(
    `Events: ${totals.rows[0].events}  ·  Page views: ${totals.rows[0].page_views}  ·  Conversions: ${totals.rows[0].conversions}`,
  );

  const byPath = await client.query(
    `select path, count(*)::int as views
     from page_events
     where event_type = 'page_view' and created_at >= now() - ($1::int * interval '1 day')
       and coalesce(utm_source, '') <> 'qa_live_deploy'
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
       and coalesce(utm_source, '') <> 'qa_live_deploy'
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
       and coalesce(utm_source, '') <> 'qa_live_deploy'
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
       and coalesce(utm_source, '') <> 'qa_live_deploy'
     group by event_type
     order by count desc, event_type asc`,
    [days],
  );
  printSection("Conversion CTA clicks and readiness completions", conversions.rows, [
    { key: "event_type", label: "Event" },
    { key: "count", label: "Count" },
  ]);

  const diagnosticEvents = await client.query(
    `select
       coalesce(utm_source, '(direct)') as source,
       coalesce(utm_campaign, '(none)') as campaign,
       coalesce(utm_content, '(none)') as content,
       count(*)::int as completions
     from page_events
     where event_type = 'diagnostic_completed'
       and created_at >= now() - ($1::int * interval '1 day')
       and ${customerFilter}
     group by 1, 2, 3
     order by completions desc, source, campaign, content`,
    [days],
  );
  printSection("diagnostic_completed by UTM", diagnosticEvents.rows, [
    { key: "source", label: "Source" },
    { key: "campaign", label: "Campaign" },
    { key: "content", label: "Content" },
    { key: "completions", label: "Completions" },
  ]);

  const readinessTable = await client.query("select to_regclass('public.readiness_checks') as name");
  if (readinessTable.rows[0]?.name) {
    const readiness = await client.query(
      `select
         coalesce(utm_source, '(direct)') as source,
         coalesce(utm_campaign, '(none)') as campaign,
         coalesce(utm_content, '(none)') as content,
         count(*)::int as completions
       from readiness_checks
       where created_at >= now() - ($1::int * interval '1 day')
         and ${customerFilter}
       group by 1, 2, 3
       order by completions desc, source, campaign, content`,
      [days],
    );
    printSection("Readiness records by UTM", readiness.rows, [
      { key: "source", label: "Source" },
      { key: "campaign", label: "Campaign" },
      { key: "content", label: "Content" },
      { key: "completions", label: "Completions" },
    ]);
  }

  const ordersTable = await client.query(
    `select exists (
       select 1 from information_schema.columns
       where table_schema = 'public' and table_name = 'orders' and column_name = 'utm_source'
     ) as present`,
  );
  if (ordersTable.rows[0]?.present) {
    const enquiries = await client.query(
      `select
         coalesce(utm_source, '(direct)') as source,
         coalesce(utm_campaign, '(none)') as campaign,
         coalesce(utm_content, '(none)') as content,
         count(*)::int as enquiries
       from orders
       where created_at >= now() - ($1::int * interval '1 day')
         and ${customerFilter}
       group by 1, 2, 3
       order by enquiries desc, source, campaign, content`,
      [days],
    );
    printSection("Enquiries by UTM", enquiries.rows, [
      { key: "source", label: "Source" },
      { key: "campaign", label: "Campaign" },
      { key: "content", label: "Content" },
      { key: "enquiries", label: "Enquiries" },
    ]);
  }

  const qaEvents = await client.query(
    `select
       count(*) filter (where event_type = 'page_view')::int as page_views,
       count(*) filter (where event_type = 'diagnostic_completed')::int as diagnostic_completed
     from page_events
     where created_at >= now() - ($1::int * interval '1 day')
       and ${qaFilter}`,
    [days],
  );
  console.log("\nQA traffic (utm_source=qa_live_deploy)");
  console.log("--------------------------------------");
  console.log(
    `Page views: ${qaEvents.rows[0].page_views}  ·  diagnostic_completed: ${qaEvents.rows[0].diagnostic_completed}`,
  );

  if (readinessTable.rows[0]?.name) {
    const qaReadiness = await client.query(
      `select
         coalesce(utm_campaign, '(none)') as campaign,
         coalesce(utm_content, '(none)') as content,
         count(*)::int as completions
       from readiness_checks
       where created_at >= now() - ($1::int * interval '1 day')
         and ${qaFilter}
       group by 1, 2
       order by completions desc, campaign, content`,
      [days],
    );
    printSection("QA readiness records by UTM", qaReadiness.rows, [
      { key: "campaign", label: "Campaign" },
      { key: "content", label: "Content" },
      { key: "completions", label: "Completions" },
    ]);
  }
} finally {
  await client.end();
}
