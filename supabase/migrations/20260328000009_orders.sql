-- ============================================================
-- Orders & order items
-- ============================================================

create type order_status   as enum ('pending','confirmed','processing','shipped','delivered','cancelled','refunded');
create type payment_status as enum ('pending','paid','failed','refunded');

create table orders (
  id                       uuid           primary key default gen_random_uuid(),
  order_number             text           not null unique,
  user_id                  uuid           references profiles (id) on delete set null,

  status                   order_status   not null default 'pending',
  payment_status           payment_status not null default 'pending',
  stripe_payment_intent_id text,

  -- Shipping address snapshot
  shipping_first_name  text not null,
  shipping_last_name   text not null,
  shipping_address1    text not null,
  shipping_address2    text,
  shipping_city        text not null,
  shipping_state       text,
  shipping_postal_code text not null,
  shipping_country     text not null default 'US',
  shipping_phone       text,

  -- Totals
  subtotal       numeric(10,2) not null,
  shipping_total numeric(10,2) not null default 0,
  tax_total      numeric(10,2) not null default 0,
  total          numeric(10,2) not null,

  notes      text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index orders_user_idx    on orders (user_id) where user_id is not null;
create index orders_number_idx  on orders (order_number);
create index orders_status_idx  on orders (status);

create trigger orders_updated_at
  before update on orders
  for each row execute function update_updated_at();

-- ── Order items ───────────────────────────────────────────────

create table order_items (
  id           uuid           primary key default gen_random_uuid(),
  order_id     uuid           not null references orders (id) on delete cascade,
  product_id   uuid           references products (id) on delete set null,
  product_name text           not null,
  product_sku  text,
  price        numeric(10,2)  not null,
  quantity     int            not null check (quantity > 0),
  subtotal     numeric(10,2)  not null,
  created_at   timestamptz    not null default now()
);

create index order_items_order_idx on order_items (order_id);

-- ── RLS ──────────────────────────────────────────────────────
alter table orders      enable row level security;
alter table order_items enable row level security;

create policy "orders: owner read"
  on orders for select to authenticated
  using (auth.uid() = user_id);

create policy "orders: authenticated admin full access"
  on orders for all to authenticated
  using (true) with check (true);

create policy "order_items: owner read via order"
  on order_items for select to authenticated
  using (
    exists (select 1 from orders where orders.id = order_items.order_id and orders.user_id = auth.uid())
  );

create policy "order_items: authenticated admin full access"
  on order_items for all to authenticated
  using (true) with check (true);
