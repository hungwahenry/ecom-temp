-- ============================================================
-- Simplify products: remove variants/options/inventory.
-- Inventory is now tracked directly on the product row.
-- ============================================================

-- Drop dependent tables (cascade cleans up indexes/triggers)
drop table if exists inventory            cascade;
drop table if exists product_variants     cascade;
drop table if exists product_option_values cascade;
drop table if exists product_options      cascade;

-- Add inventory + SKU fields directly to products
alter table products
  add column sku                text        unique,
  add column quantity           int         not null default 0 check (quantity >= 0),
  add column low_stock_threshold int        not null default 5  check (low_stock_threshold >= 0),
  add column track_inventory    boolean     not null default true,
  add column allow_overselling  boolean     not null default false;

create index products_sku_idx on products (sku) where sku is not null;
