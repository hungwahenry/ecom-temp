import { createClient } from "@/lib/supabase/server";
import type { PublicProduct } from "../products-page/types";
import type { PublicCollection } from "../collections-page/types";

export async function getFeaturedProducts(limit = 4): Promise<PublicProduct[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("id, name, slug, description, price, compare_at_price, sku, quantity, track_inventory, allow_overselling, collection_id, tags, images: product_images (id, path, alt, position)")
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data ?? []) as PublicProduct[];
}

export async function getPublicCollections(): Promise<PublicCollection[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("collections")
    .select("id, name, slug, description, image_path, position")
    .eq("is_active", true)
    .order("position", { ascending: true });
  return (data ?? []) as PublicCollection[];
}
