-- ============================================================
-- Settings
-- Generic key/value store for all site configuration.
-- Keys are namespaced by prefix (e.g. stripe_*, shipping_*).
-- ============================================================

create table settings (
  key        text        primary key,
  value      text,
  updated_at timestamptz not null default now()
);

create trigger settings_updated_at
  before update on settings
  for each row execute function update_updated_at();

alter table settings enable row level security;

create policy "settings: authenticated full access"
  on settings for all to authenticated using (true) with check (true);

-- Seed default payment settings
insert into settings (key, value) values
  ('stripe_enabled',         'false'),
  ('stripe_mode',            'test'),
  ('stripe_publishable_key', null),
  ('stripe_secret_key',      null),
  ('stripe_webhook_secret',  null);
