-- ============================================================
-- Customer profiles & addresses
-- Profiles are auto-created via trigger on auth.users insert.
-- ============================================================

create table profiles (
  id         uuid        primary key references auth.users (id) on delete cascade,
  email      text        not null,
  first_name text,
  last_name  text,
  phone      text,
  role       text        not null default 'customer'
                         check (role in ('admin', 'customer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger profiles_updated_at
  before update on profiles
  for each row execute function update_updated_at();

alter table profiles enable row level security;

create policy "profiles: owner full access"
  on profiles for all to authenticated
  using  (auth.uid() = id)
  with check (auth.uid() = id);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ── Addresses ────────────────────────────────────────────────

create table addresses (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references profiles (id) on delete cascade,
  label       text,
  first_name  text        not null,
  last_name   text        not null,
  address1    text        not null,
  address2    text,
  city        text        not null,
  state       text,
  postal_code text        not null,
  country     text        not null default 'US',
  phone       text,
  is_default  boolean     not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index addresses_user_idx on addresses (user_id);

create trigger addresses_updated_at
  before update on addresses
  for each row execute function update_updated_at();

alter table addresses enable row level security;

create policy "addresses: owner full access"
  on addresses for all to authenticated
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);
