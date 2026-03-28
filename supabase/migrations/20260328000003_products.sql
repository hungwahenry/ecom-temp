-- ============================================================
-- Products
-- Physical products only. Variants are driven by up to 3
-- option axes (e.g. Size, Color). Each combination of option
-- values becomes one product_variant row. Inventory is tracked
-- per variant.
-- ============================================================

-- ── Status enum ─────────────────────────────────────────────
create type product_status as enum ('draft', 'active', 'archived');

-- ── Products ────────────────────────────────────────────────
create table products (
  id               uuid           primary key default gen_random_uuid(),

  -- Core
  name             text           not null check (char_length(name) between 1 and 255),
  slug             text           not null unique
                                  check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description      text           check (description is null or char_length(description) <= 5000),
  status           product_status not null default 'draft',
  tags             text[]         not null default '{}',

  -- Pricing (base — variants may override)
  price            numeric(10, 2) not null check (price >= 0),
  compare_at_price numeric(10, 2) check (compare_at_price is null or compare_at_price >= 0),

  -- Organisation
  collection_id    uuid           references collections (id) on delete set null,

  -- Shipping
  weight           numeric(10, 3) check (weight is null or weight > 0),
  weight_unit      text           not null default 'kg'
                                  check (weight_unit in ('kg', 'lb')),
  length           numeric(10, 2) check (length is null or length > 0),
  width            numeric(10, 2) check (width  is null or width  > 0),
  height           numeric(10, 2) check (height is null or height > 0),
  dimensions_unit  text           not null default 'cm'
                                  check (dimensions_unit in ('cm', 'in')),

  -- SEO
  seo_title        text           check (seo_title is null or char_length(seo_title) <= 70),
  seo_description  text           check (seo_description is null or char_length(seo_description) <= 160),

  created_at       timestamptz    not null default now(),
  updated_at       timestamptz    not null default now()
);

create index products_slug_idx        on products (slug);
create index products_status_idx      on products (status);
create index products_collection_idx  on products (collection_id);
create index products_tags_idx        on products using gin (tags);

create trigger products_updated_at
  before update on products
  for each row execute function update_updated_at();

-- ── Product options (e.g. "Size", "Color") ──────────────────
-- Up to 3 option axes per product (industry standard).
create table product_options (
  id         uuid        primary key default gen_random_uuid(),
  product_id uuid        not null references products (id) on delete cascade,
  name       text        not null check (char_length(name) between 1 and 50),
  position   int         not null default 0 check (position between 0 and 2), -- max 3 options
  created_at timestamptz not null default now(),

  unique (product_id, position),
  unique (product_id, name)
);

create index product_options_product_idx on product_options (product_id);

-- ── Product option values (e.g. "Small", "Red") ─────────────
create table product_option_values (
  id        uuid primary key default gen_random_uuid(),
  option_id uuid not null references product_options (id) on delete cascade,
  value     text not null check (char_length(value) between 1 and 100),
  position  int  not null default 0,

  unique (option_id, value)
);

create index product_option_values_option_idx on product_option_values (option_id);

-- ── Product variants ─────────────────────────────────────────
-- Each row is one purchasable combination (e.g. "Small / Red").
-- option1/2/3 store the selected value for each option axis.
-- A product with no options has exactly one variant with
-- option1 = 'Default'.
create table product_variants (
  id               uuid           primary key default gen_random_uuid(),
  product_id       uuid           not null references products (id) on delete cascade,

  title            text           not null, -- e.g. "Small / Red" — denormalised for display
  option1          text,                    -- value of option at position 0
  option2          text,                    -- value of option at position 1
  option3          text,                    -- value of option at position 2

  sku              text           unique,
  barcode          text,

  -- Pricing — null means inherit from product
  price            numeric(10, 2) check (price is null or price >= 0),
  compare_at_price numeric(10, 2) check (compare_at_price is null or compare_at_price >= 0),

  position         int            not null default 0,
  created_at       timestamptz    not null default now(),
  updated_at       timestamptz    not null default now(),

  unique (product_id, option1, option2, option3)
);

create index product_variants_product_idx on product_variants (product_id);
create index product_variants_sku_idx     on product_variants (sku) where sku is not null;

create trigger product_variants_updated_at
  before update on product_variants
  for each row execute function update_updated_at();

-- ── Inventory ────────────────────────────────────────────────
create table inventory (
  id                  uuid        primary key default gen_random_uuid(),
  variant_id          uuid        not null unique references product_variants (id) on delete cascade,
  quantity            int         not null default 0 check (quantity >= 0),
  low_stock_threshold int         not null default 5  check (low_stock_threshold >= 0),
  allow_overselling   boolean     not null default false,
  track_inventory     boolean     not null default true,
  updated_at          timestamptz not null default now()
);

create trigger inventory_updated_at
  before update on inventory
  for each row execute function update_updated_at();

-- ── Product images ───────────────────────────────────────────
-- Multiple images per product, position-ordered.
-- Storage path convention: products/{product_id}/{position}_{filename}
create table product_images (
  id         uuid        primary key default gen_random_uuid(),
  product_id uuid        not null references products (id) on delete cascade,
  path       text        not null,
  alt        text        check (alt is null or char_length(alt) <= 255),
  position   int         not null default 0,
  created_at timestamptz not null default now(),

  unique (product_id, position)
);

create index product_images_product_idx on product_images (product_id);

-- ── RLS ──────────────────────────────────────────────────────
alter table products             enable row level security;
alter table product_options      enable row level security;
alter table product_option_values enable row level security;
alter table product_variants     enable row level security;
alter table inventory            enable row level security;
alter table product_images       enable row level security;

create policy "products: authenticated full access"
  on products for all to authenticated using (true) with check (true);

create policy "product_options: authenticated full access"
  on product_options for all to authenticated using (true) with check (true);

create policy "product_option_values: authenticated full access"
  on product_option_values for all to authenticated using (true) with check (true);

create policy "product_variants: authenticated full access"
  on product_variants for all to authenticated using (true) with check (true);

create policy "inventory: authenticated full access"
  on inventory for all to authenticated using (true) with check (true);

create policy "product_images: authenticated full access"
  on product_images for all to authenticated using (true) with check (true);
