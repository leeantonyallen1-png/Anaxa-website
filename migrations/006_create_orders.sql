-- Customer delivery journey. Numbered 006+ so a parallel 005 migration can land first.
-- Idempotent: safe to re-run.

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'enquiry',
  source text not null default 'direct',
  is_demo boolean not null default false,
  contact_name text not null,
  email text not null,
  phone text,
  company_name text,
  trade_sector text,
  wa_location text,
  website_url text,
  intake_note text,
  has_existing_materials boolean,
  assessment_request_id uuid,
  readiness_ref text,
  fit_score integer,
  fit_band text,
  fit_reasons jsonb not null default '[]'::jsonb,
  fit_decision text not null default 'pending',
  decline_suggestion text,
  founding_slot text,
  pricing_tier text,
  deposit_cents integer,
  balance_cents integer,
  payment_links_visible boolean not null default false,
  deposit_paid_at timestamptz,
  deposit_stripe_ref text,
  balance_paid_at timestamptz,
  balance_stripe_ref text,
  portal_token_hash text unique,
  portal_token_hint text,
  evidence jsonb not null default '{}'::jsonb,
  evidence_progress integer not null default 0,
  agent_notes text,
  require_human_review boolean not null default true,
  human_review_completed_at timestamptz,
  human_review_checklist jsonb not null default '{}'::jsonb,
  revision_count integer not null default 0,
  revisions_included integer not null default 1,
  customer_approved_at timestamptz,
  live_slug text,
  hosting_end_date date,
  verified_as_at date,
  delivered_at timestamptz,
  satisfaction_rating integer,
  satisfaction_comment text,
  human_minutes integer not null default 0,
  unusual_requirements text,
  constraint orders_status_check check (status in (
    'enquiry',
    'qualified',
    'declined',
    'reserved',
    'awaiting_deposit',
    'deposit_paid',
    'collecting_evidence',
    'evidence_checks',
    'drafting',
    'design',
    'awaiting_fact_confirmation',
    'facts_confirmed',
    'human_review',
    'customer_review',
    'revision_requested',
    'approved',
    'awaiting_balance',
    'delivered',
    'cancelled'
  )),
  constraint orders_source_check check (source in ('assessment', 'readiness', 'direct', 'ops')),
  constraint orders_founding_slot_check check (
    founding_slot is null or founding_slot in ('FC-01', 'FC-02', 'FC-03')
  ),
  constraint orders_pricing_tier_check check (
    pricing_tier is null or pricing_tier in ('founding', 'standard')
  ),
  constraint orders_fit_decision_check check (
    fit_decision in ('pending', 'qualified', 'review', 'declined')
  ),
  constraint orders_satisfaction_check check (
    satisfaction_rating is null or (satisfaction_rating >= 1 and satisfaction_rating <= 5)
  )
);

create unique index if not exists orders_founding_slot_uidx
  on orders (founding_slot)
  where founding_slot is not null;

create index if not exists orders_email_idx on orders (email);
create index if not exists orders_status_idx on orders (status, updated_at desc);
create index if not exists orders_created_at_idx on orders (created_at desc);
create index if not exists orders_assessment_idx on orders (assessment_request_id);

create table if not exists order_events (
  id bigserial primary key,
  order_id uuid not null references orders(id) on delete cascade,
  created_at timestamptz not null default now(),
  actor text not null,
  event_type text not null,
  summary text not null,
  payload jsonb not null default '{}'::jsonb
);

create index if not exists order_events_order_created_idx
  on order_events (order_id, created_at desc);

create table if not exists ops_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

insert into ops_settings (key, value)
values
  ('require_human_review_standard', 'true'::jsonb),
  ('founding_slots_total', '3'::jsonb)
on conflict (key) do nothing;
