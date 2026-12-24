alter table assessment_requests
  alter column company_name drop not null,
  alter column trade_sector drop not null,
  alter column wa_location drop not null;
