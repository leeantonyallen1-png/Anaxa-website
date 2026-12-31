-- Issues, queued outbound messages, and human-minute logs.

create table if not exists order_issues (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  source text not null default 'rules',
  severity text not null,
  code text not null,
  section text,
  ops_message text not null,
  customer_message text not null,
  status text not null default 'open',
  resolved_at timestamptz,
  constraint order_issues_severity_check check (severity in ('low', 'medium', 'high')),
  constraint order_issues_status_check check (status in ('open', 'resolved', 'waived')),
  constraint order_issues_source_check check (source in ('rules', 'agent', 'ops'))
);

create index if not exists order_issues_order_status_idx
  on order_issues (order_id, status, created_at desc);

create unique index if not exists order_issues_open_code_uidx
  on order_issues (order_id, code)
  where status = 'open' and source = 'rules';

create table if not exists outbound_messages (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  created_at timestamptz not null default now(),
  kind text not null,
  to_email text not null,
  subject text not null,
  body text not null,
  status text not null default 'queued',
  send_after timestamptz,
  approved_at timestamptz,
  sent_at timestamptz,
  cancelled_at timestamptz,
  constraint outbound_messages_status_check check (status in ('queued', 'approved', 'sent', 'cancelled')),
  constraint outbound_messages_kind_check check (kind in (
    'enquiry_ack',
    'decline_redirect',
    'portal_invite',
    'payment_invite',
    'evidence_reminder',
    'deadline_reminder',
    'fact_confirmation',
    'draft_ready',
    'revision_ready',
    'delivery',
    'renewal_reminder',
    'other'
  ))
);

create index if not exists outbound_messages_status_idx
  on outbound_messages (status, created_at desc);
create index if not exists outbound_messages_order_idx
  on outbound_messages (order_id, created_at desc);

create table if not exists order_time_logs (
  id bigserial primary key,
  order_id uuid not null references orders(id) on delete cascade,
  created_at timestamptz not null default now(),
  minutes integer not null,
  stage text,
  note text,
  actor text not null default 'ops',
  constraint order_time_logs_minutes_check check (minutes > 0 and minutes <= 480)
);

create index if not exists order_time_logs_order_idx
  on order_time_logs (order_id, created_at desc);
