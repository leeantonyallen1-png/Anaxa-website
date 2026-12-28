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
);

create index if not exists page_events_created_at_idx
  on page_events (created_at desc);

create index if not exists page_events_event_type_created_at_idx
  on page_events (event_type, created_at desc);

create index if not exists page_events_utm_source_campaign_idx
  on page_events (utm_source, utm_campaign);
