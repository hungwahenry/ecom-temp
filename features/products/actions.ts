"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { productSchema } from "./validation";
import { createProduct, updateProduct, deleteProduct } from "./service";
import type { ProductImage, ProductResult } from "./types";
import type { LocalImage } from "./components/product-images-upload";

function parseProduct(formData: FormData) {
  return {
    name:                formData.get("name"),
    slug:                formData.get("slug"),
    description:         formData.get("description")      || null,
    status:              formData.get("status"),
    tags:                JSON.parse((formData.get("tags") as string) || "[]"),
    price:               formData.get("price"),
    compare_at_price:    formData.get("compare_at_price") || null,
    sku:                 formData.get("sku")               || null,
    quantity:            formData.get("quantity"),
    low_stock_threshold: formData.get("low_stock_threshold"),
    track_inventory:     formData.get("track_inventory") === "true",
    allow_overselling:   formData.get("allow_overselling") === "true",
    collection_id:       formData.get("collection_id")    || null,
    weight:              formData.get("weight")           || null,
    weight_unit:         formData.get("weight_unit"),
    length:              formData.get("length")           || null,
    width:               formData.get("width")            || null,
    height:              formData.get("height")           || null,
    dimensions_unit:     formData.get("dimensions_unit"),
    seo_title:           formData.get("seo_title")        || null,
    seo_description:     formData.get("seo_description")  || null,
  };
}

async function syncImages(
  productId: string,
  images: LocalImage[],
  deletedImages: ProductImage[],
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  // 1. Delete removed persisted images from DB + storage
  for (const img of deletedImages) {
    const { error } = await supabase.from("product_images").delete().eq("id", img.id);
    if (error) return { success: false, error: error.message };
    await supabase.storage.from("images").remove([img.path]);
  }

  // 2. Update positions of retained persisted images
  for (const img of images.filter((i) => i.persisted)) {
    const { error } = await supabase
      .from("product_images")
      .update({ position: img.position })
      .eq("id", img.id);
    if (error) return { success: false, error: error.message };
  }

  // 3. Insert new (non-persisted) images
  const newImages = images.filter((i) => !i.persisted);
  if (newImages.length > 0) {
    const { error } = await supabase.from("product_images").insert(
      newImages.map((img) => ({
        product_id: productId,
        path:       img.path,
        position:   img.position,
        alt:        img.alt ?? null,
      })),
    );
    if (error) return { success: false, error: error.message };
  }

  return { success: true };
}

export async function createProductAction(
  formData: FormData,
): Promise<ProductResult> {
  const parsed = productSchema.safeParse(parseProduct(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const result = await createProduct({
    ...parsed.data,
    description:      parsed.data.description      ?? null,
    compare_at_price: parsed.data.compare_at_price ?? null,
    sku:              parsed.data.sku              ?? null,
    collection_id:    parsed.data.collection_id    ?? null,
    weight:           parsed.data.weight           ?? null,
    length:           parsed.data.length           ?? null,
    width:            parsed.data.width            ?? null,
    height:           parsed.data.height           ?? null,
    seo_title:        parsed.data.seo_title        ?? null,
    seo_description:  parsed.data.seo_description  ?? null,
  });
  if (!result.success) return result;

  const images: LocalImage[] = JSON.parse((formData.get("images") as string) || "[]");
  if (images.length > 0) {
    const imgResult = await syncImages(result.data.id, images, []);
    if (!imgResult.success) return { success: false, error: imgResult.error! };
  }

  revalidatePath("/backstage/products");
  return result;
}

export async function updateProductAction(
  id: string,
  formData: FormData,
): Promise<ProductResult> {
  const parsed = productSchema.safeParse(parseProduct(formData));
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const result = await updateProduct(id, {
    ...parsed.data,
    description:      parsed.data.description      ?? null,
    compare_at_price: parsed.data.compare_at_price ?? null,
    sku:              parsed.data.sku              ?? null,
    collection_id:    parsed.data.collection_id    ?? null,
    weight:           parsed.data.weight           ?? null,
    length:           parsed.data.length           ?? null,
    width:            parsed.data.width            ?? null,
    height:           parsed.data.height           ?? null,
    seo_title:        parsed.data.seo_title        ?? null,
    seo_description:  parsed.data.seo_description  ?? null,
  });
  if (!result.success) return result;

  const images: LocalImage[] = JSON.parse((formData.get("images") as string) || "[]");
  const deletedImages: ProductImage[] = JSON.parse((formData.get("deleted_images") as string) || "[]");
  const imgResult = await syncImages(id, images, deletedImages);
  if (!imgResult.success) return { success: false, error: imgResult.error! };

  revalidatePath("/backstage/products");
  revalidatePath(`/backstage/products/${id}/edit`);
  return result;
}

export async function deleteProductAction(
  id: string,
): Promise<{ success: boolean; error?: string }> {
  const result = await deleteProduct(id);
  if (result.success) revalidatePath("/backstage/products");
  return result;
}
