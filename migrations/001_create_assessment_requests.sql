create table if not exists assessment_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company_name text not null,
  trade_sector text not null,
  wa_location text not null,
  email text not null,
  phone text,
  website_url text,
  pdf_filename text,
  pdf_content_type text,
  pdf_size integer,
  pdf_bytes bytea
);

create index if not exists assessment_requests_created_at_idx
  on assessment_requests (created_at desc);

create index if not exists assessment_requests_email_idx
  on assessment_requests (email);
