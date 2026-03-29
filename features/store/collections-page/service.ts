import { createClient } from "@/lib/supabase/server";
import type { PublicProduct } from "../products-page/types";
import type { PublicCollection } from "./types";

const PRODUCT_SELECT = "id, name, slug, description, price, compare_at_price, sku, quantity, track_inventory, allow_overselling, collection_id, tags, images: product_images (id, path, alt, position)";

export async function getPublicCollectionBySlug(slug: string): Promise<PublicCollection | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("collections")
    .select("id, name, slug, description, image_path, position")
    .eq("is_active", true)
    .eq("slug", slug)
    .single();
  return data as PublicCollection | null;
}

export async function getCollectionProducts(collectionId: string): Promise<PublicProduct[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("status", "active")
    .eq("collection_id", collectionId)
    .order("created_at", { ascending: false });
  return (data ?? []) as PublicProduct[];
}
