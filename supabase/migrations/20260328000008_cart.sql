-- ============================================================
-- Server-side cart
-- Supports both authenticated users and anonymous sessions.
-- Anonymous carts use a session_id stored in a browser cookie.
-- On login, the anonymous cart is merged into the user cart.
-- ============================================================

create table carts (
  id         uuid        primary key default gen_random_uuid(),
  user_id    uuid        references profiles (id) on delete cascade,
  session_id text,       -- anonymous cart identifier
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint carts_owner_check check (
    (user_id is not null) or (session_id is not null)
  )
);

create index carts_user_idx    on carts (user_id)    where user_id    is not null;
create index carts_session_idx on carts (session_id) where session_id is not null;

create trigger carts_updated_at
  before update on carts
  for each row execute function update_updated_at();

-- ── Cart items ────────────────────────────────────────────────

create table cart_items (
  id         uuid        primary key default gen_random_uuid(),
  cart_id    uuid        not null references carts (id) on delete cascade,
  product_id uuid        not null references products (id) on delete cascade,
  quantity   int         not null default 1 check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  unique (cart_id, product_id)
);

create index cart_items_cart_idx on cart_items (cart_id);

create trigger cart_items_updated_at
  before update on cart_items
  for each row execute function update_updated_at();

-- ── RLS ──────────────────────────────────────────────────────
alter table carts      enable row level security;
alter table cart_items enable row level security;

-- Authenticated users own their carts
create policy "carts: owner access"
  on carts for all to authenticated
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Anon users can manage carts via service role (server actions use service role)
create policy "carts: anon full access"
  on carts for all to anon using (true) with check (true);

create policy "cart_items: owner access"
  on cart_items for all to authenticated
  using  (exists (select 1 from carts where carts.id = cart_items.cart_id and carts.user_id = auth.uid()))
  with check (exists (select 1 from carts where carts.id = cart_items.cart_id and carts.user_id = auth.uid()));

create policy "cart_items: anon full access"
  on cart_items for all to anon using (true) with check (true);
