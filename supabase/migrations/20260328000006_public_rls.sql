-- ============================================================
-- Public read access for storefront pages.
-- The anon role can read active products, collections and images.
-- ============================================================

-- Products: anon can read active products
create policy "products: public read active"
  on products for select to anon
  using (status = 'active');

-- Product images: anon can read images for active products
create policy "product_images: public read"
  on product_images for select to anon
  using (
    exists (
      select 1 from products
      where products.id = product_images.product_id
        and products.status = 'active'
    )
  );

-- Collections: anon can read active collections
create policy "collections: public read active"
  on collections for select to anon
  using (is_active = true);
