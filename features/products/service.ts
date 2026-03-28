import { createClient } from "@/lib/supabase/server";
import type {
  Product,
  ProductFull,
  ProductFullResult,
  ProductImage,
  ProductInsert,
  ProductResult,
  ProductsResult,
  ProductUpdate,
} from "./types";

// ── Products ──────────────────────────────────────────────────────────────────

export async function getProducts(): Promise<ProductsResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(`*, images: product_images (id, path, alt, position)`)
    .order("created_at", { ascending: false });

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as any };
}

export async function getProductById(id: string): Promise<ProductFullResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(`*, images: product_images (*)`)
    .eq("id", id)
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as ProductFull };
}

export async function createProduct(input: ProductInsert): Promise<ProductResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .insert(input)
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Product };
}

export async function updateProduct(id: string, input: ProductUpdate): Promise<ProductResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Product };
}

export async function deleteProduct(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

// ── Images ────────────────────────────────────────────────────────────────────

export async function addProductImage(
  productId: string,
  path: string,
  position: number,
  alt?: string,
): Promise<{ success: boolean; data?: ProductImage; error?: string }> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("product_images")
    .insert({ product_id: productId, path, position, alt: alt ?? null })
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as ProductImage };
}

export async function deleteProductImage(
  imageId: string,
  path: string,
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from("product_images").delete().eq("id", imageId);
  if (error) return { success: false, error: error.message };

  await supabase.storage.from("images").remove([path]);
  return { success: true };
}

export async function reorderProductImages(
  images: { id: string; position: number }[],
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  for (const img of images) {
    const { error } = await supabase
      .from("product_images")
      .update({ position: img.position })
      .eq("id", img.id);
    if (error) return { success: false, error: error.message };
  }

  return { success: true };
}

export async function uploadProductImage(
  productId: string,
  file: File,
  position: number,
): Promise<{ success: true; path: string } | { success: false; error: string }> {
  const supabase = await createClient();

  const ext = file.name.split(".").pop();
  const path = `products/${productId}/${position}_${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("images")
    .upload(path, file, { upsert: true, contentType: file.type });

  if (error) return { success: false, error: error.message };
  return { success: true, path };
}
