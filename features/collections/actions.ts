"use server";

import { revalidatePath } from "next/cache";
import { collectionSchema } from "./validation";
import {
  createCollection,
  updateCollection,
  deleteCollection,
  deleteCollectionImage,
} from "./service";
import type { CollectionResult } from "./types";

export async function createCollectionAction(
  formData: FormData,
): Promise<CollectionResult> {
  const raw = {
    name:        formData.get("name"),
    slug:        formData.get("slug"),
    description: formData.get("description") || null,
    image_path:  formData.get("image_path") || null,
    position:    formData.get("position") ?? 0,
    is_active:   formData.get("is_active") === "true",
  };

  const parsed = collectionSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const result = await createCollection({
    ...parsed.data,
    description: parsed.data.description ?? null,
    image_path:  parsed.data.image_path  ?? null,
  });
  if (result.success) revalidatePath("/backstage/collections");
  return result;
}

export async function updateCollectionAction(
  id: string,
  formData: FormData,
): Promise<CollectionResult> {
  const raw = {
    name:        formData.get("name"),
    slug:        formData.get("slug"),
    description: formData.get("description") || null,
    image_path:  formData.get("image_path") || null,
    position:    formData.get("position") ?? 0,
    is_active:   formData.get("is_active") === "true",
  };

  const parsed = collectionSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const result = await updateCollection(id, {
    ...parsed.data,
    description: parsed.data.description ?? null,
    image_path:  parsed.data.image_path  ?? null,
  });
  if (result.success) revalidatePath("/backstage/collections");
  return result;
}

export async function deleteCollectionAction(
  id: string,
  imagePath?: string | null,
): Promise<{ success: boolean; error?: string }> {
  if (imagePath) await deleteCollectionImage(imagePath);

  const result = await deleteCollection(id);
  if (result.success) revalidatePath("/backstage/collections");
  return result;
}
