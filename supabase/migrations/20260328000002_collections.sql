-- ============================================================
-- Collections
-- A collection groups products (e.g. "Summer", "Accessories").
-- Products reference collections; deleting a collection sets
-- product.collection_id to null rather than cascading.
-- ============================================================
create table collections (
  id          uuid        primary key default gen_random_uuid(),
  name        text        not null check (char_length(name) between 1 and 255),
  slug        text        not null unique
                          check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text        check (description is null or char_length(description) <= 2000),
  image_path  text,                        -- storage path: collections/{id}/cover.webp
  position    int         not null default 0 check (position >= 0),
  is_active   boolean     not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index collections_slug_idx      on collections (slug);
create index collections_position_idx  on collections (position);
create index collections_is_active_idx on collections (is_active);

create trigger collections_updated_at
  before update on collections
  for each row execute function update_updated_at();

-- ============================================================
-- RLS
-- ============================================================
alter table collections enable row level security;

create policy "collections: authenticated full access"
  on collections for all
  to authenticated
  using (true)
  with check (true);
