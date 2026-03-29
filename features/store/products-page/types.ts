import type { Product, ProductImage } from "@/features/products/types";

export type PublicProduct = Pick<
  Product,
  | "id" | "name" | "slug" | "description" | "price" | "compare_at_price"
  | "sku" | "quantity" | "track_inventory" | "allow_overselling"
  | "collection_id" | "tags"
> & {
  images: Pick<ProductImage, "id" | "path" | "alt" | "position">[];
};
