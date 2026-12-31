-- Enquiry attribution for outreach tracking. Idempotent.

alter table orders add column if not exists utm_source varchar(100);
alter table orders add column if not exists utm_medium varchar(100);
alter table orders add column if not exists utm_campaign varchar(120);
alter table orders add column if not exists utm_content varchar(120);
alter table orders add column if not exists readiness_check_id text;

create index if not exists orders_utm_source_campaign_idx
  on orders (utm_source, utm_campaign);

create index if not exists readiness_checks_utm_source_campaign_idx
  on readiness_checks (utm_source, utm_campaign);
