import { createClient } from "@/lib/supabase/server";
import type { PublicProduct } from "./types";

const PRODUCT_SELECT = "id, name, slug, description, price, compare_at_price, sku, quantity, track_inventory, allow_overselling, collection_id, tags, images: product_images (id, path, alt, position)";

export async function getPublicProducts(): Promise<PublicProduct[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", "active")
    .order("created_at", { ascending: false });
  return (data ?? []) as PublicProduct[];
}

export async function getPublicProductBySlug(slug: string): Promise<PublicProduct | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", "active")
    .eq("slug", slug)
    .single();
  return data as PublicProduct | null;
}
