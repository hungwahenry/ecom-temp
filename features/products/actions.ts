"use server";

import { revalidatePath } from "next/cache";
import { productSchema } from "./validation";
import { createProduct, updateProduct, deleteProduct } from "./service";
import type { ProductResult } from "./types";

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

  if (result.success) revalidatePath("/products");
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

  if (result.success) {
    revalidatePath("/products");
    revalidatePath(`/products/${id}/edit`);
  }
  return result;
}

export async function deleteProductAction(
  id: string,
): Promise<{ success: boolean; error?: string }> {
  const result = await deleteProduct(id);
  if (result.success) revalidatePath("/products");
  return result;
}
