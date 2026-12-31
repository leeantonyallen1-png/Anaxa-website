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
);

create index if not exists readiness_checks_created_at_idx
  on readiness_checks (created_at desc);

create index if not exists readiness_checks_email_idx
  on readiness_checks (email);
