create table if not exists pages (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  content     text,
  status      text not null default 'draft' check (status in ('draft', 'published')),
  seo_title   text,
  seo_description text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Updated-at trigger
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger pages_updated_at
  before update on pages
  for each row execute procedure set_updated_at();

-- RLS
alter table pages enable row level security;

-- Public can read published pages
create policy "public read published pages"
  on pages for select
  using (status = 'published');

-- Admins (service role) can do everything — handled via createAdminClient
