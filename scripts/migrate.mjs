import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

const url = process.env.DATABASE_URL?.trim() ?? "";
const files = (await readdir("migrations").catch(() => []))
  .filter((f) => f.endsWith(".sql"))
  .sort();
if (url === "" || files.length === 0) {
  console.log("migrate: nothing to do");
  process.exit(0);
}
const client = new pg.Client({
  connectionString: process.env.DATABASE_URL_UNPOOLED?.trim() || url,
});
await client.connect();
try {
  await client.query("set lock_timeout = '60s'");
  await client.query("select pg_advisory_lock(7272741)");
  await client.query(
    "create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())",
  );
  const done = new Set(
    (await client.query("select name from schema_migrations")).rows.map((r) => r.name),
  );
  for (const file of files.filter((f) => !done.has(f))) {
    await client.query("begin");
    try {
      await client.query(await readFile(`migrations/${file}`, "utf8"));
      await client.query("insert into schema_migrations (name) values ($1)", [file]);
      await client.query("commit");
      console.log(`migrate: applied ${file}`);
    } catch (error) {
      await client.query("rollback");
      throw error;
    }
  }
  await client.query(`
    create table if not exists page_events (
      id bigserial primary key,
      created_at timestamptz not null default now(),
      event_type varchar(64) not null,
      path varchar(255) not null,
      referrer_host varchar(255),
      utm_source varchar(100),
      utm_medium varchar(100),
      utm_campaign varchar(120),
      utm_content varchar(120),
      cta_label varchar(120),
      device_type varchar(16)
    )
  `);
  await client.query(
    "create index if not exists page_events_created_at_idx on page_events (created_at desc)",
  );
  await client.query(
    "create index if not exists page_events_event_type_created_at_idx on page_events (event_type, created_at desc)",
  );
  await client.query(
    "create index if not exists page_events_utm_source_campaign_idx on page_events (utm_source, utm_campaign)",
  );
  await client.query(`
    create table if not exists readiness_checks (
      id uuid primary key default gen_random_uuid(),
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now(),
      email text,
      answers jsonb not null,
      score integer not null,
      band text not null,
      top_weaknesses jsonb not null,
      sector text,
      statement_url text,
      pdf_filename text,
      pdf_content_type text,
      pdf_size integer,
      pdf_bytes bytea,
      utm_source varchar(100),
      utm_medium varchar(100),
      utm_campaign varchar(120),
      utm_content varchar(120)
    )
  `);
} finally {
  await client.end();
}
