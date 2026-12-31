-- Evidence files, drafts, and factual confirmations for the delivery journey.

create table if not exists order_files (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  created_at timestamptz not null default now(),
  section text not null,
  kind text not null default 'evidence',
  filename text not null,
  content_type text not null,
  byte_size integer not null,
  bytes bytea not null,
  constraint order_files_kind_check check (kind in ('evidence', 'draft_pdf', 'draft_master', 'final_pdf', 'final_master')),
  constraint order_files_size_check check (byte_size > 0 and byte_size <= 10485760)
);

create index if not exists order_files_order_idx on order_files (order_id, created_at desc);
create index if not exists order_files_kind_idx on order_files (order_id, kind);

create table if not exists order_confirmations (
  order_id uuid not null references orders(id) on delete cascade,
  section text not null,
  confirmed_at timestamptz not null default now(),
  confirmed_name text,
  primary key (order_id, section),
  constraint order_confirmations_section_check check (section in (
    'company', 'people', 'projects', 'insurances', 'licences', 'safety'
  ))
);
