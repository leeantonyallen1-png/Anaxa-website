alter table assessment_requests
  add column if not exists no_existing_materials boolean not null default false,
  add column if not exists intake_note text;
