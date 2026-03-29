-- ============================================================
-- Fix RLS policies across all tables.
--
-- Strategy:
--   • Admin operations use the service-role client which bypasses
--     RLS entirely — no "admin full access" policies needed.
--   • Customers (authenticated) get owner-scoped access to their
--     own data (profiles, addresses, orders, cart).
--   • Storefront visitors (anon + authenticated) get read-only
--     access to active/public catalog content.
--   • settings, orders write, and cart anon access are all
--     handled server-side via the service-role client.
-- ============================================================

-- ── Catalog: drop overly permissive authenticated policies ───
-- Any logged-in customer previously had full write access to
-- collections, products, images and site settings.

drop policy if exists "collections: authenticated full access"         on collections;
drop policy if exists "products: authenticated full access"            on products;
drop policy if exists "product_images: authenticated full access"      on product_images;
drop policy if exists "settings: authenticated full access"            on settings;

-- ── Catalog: authenticated customers can read active content ─
-- Mirrors the anon policies so logged-in customers can still
-- browse the storefront.

create policy "collections: authenticated read active"
  on collections for select to authenticated
  using (is_active = true);

create policy "products: authenticated read active"
  on products for select to authenticated
  using (status = 'active');

create policy "product_images: authenticated read active"
  on product_images for select to authenticated
  using (
    exists (
      select 1 from products
      where products.id = product_images.product_id
        and products.status = 'active'
    )
  );

-- settings: no access for anon or authenticated — service role only.

-- ── Orders: drop blanket authenticated write access ──────────
-- The "owner read" policies already exist and are correct.
-- Admin order management uses the service-role client.

drop policy if exists "orders: authenticated admin full access"      on orders;
drop policy if exists "order_items: authenticated admin full access" on order_items;

-- ── Cart: drop open anon policies ────────────────────────────
-- Anonymous cart operations run through server actions that use
-- the service-role client, so no RLS policy is needed for anon.

drop policy if exists "carts: anon full access"      on carts;
drop policy if exists "cart_items: anon full access" on cart_items;
