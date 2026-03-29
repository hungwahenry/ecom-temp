"use server";

import { revalidatePath } from "next/cache";
import { pageSchema } from "./validation";
import { createPage, updatePage, deletePage } from "./service";
import type { PageResult } from "./types";

export async function createPageAction(formData: FormData): Promise<PageResult> {
  const raw = {
    title:           formData.get("title"),
    slug:            formData.get("slug"),
    content:         formData.get("content") || null,
    status:          formData.get("status"),
    seo_title:       formData.get("seo_title") || null,
    seo_description: formData.get("seo_description") || null,
  };

  const parsed = pageSchema.safeParse(raw);
  if (!parsed.success) return { success: false, error: parsed.error.issues[0].message };

  const result = await createPage({
    ...parsed.data,
    content:         parsed.data.content         ?? null,
    seo_title:       parsed.data.seo_title       ?? null,
    seo_description: parsed.data.seo_description ?? null,
  });

  if (result.success) revalidatePath("/backstage/pages");
  return result;
}

export async function updatePageAction(id: string, formData: FormData): Promise<PageResult> {
  const raw = {
    title:           formData.get("title"),
    slug:            formData.get("slug"),
    content:         formData.get("content") || null,
    status:          formData.get("status"),
    seo_title:       formData.get("seo_title") || null,
    seo_description: formData.get("seo_description") || null,
  };

  const parsed = pageSchema.safeParse(raw);
  if (!parsed.success) return { success: false, error: parsed.error.issues[0].message };

  const result = await updatePage(id, {
    ...parsed.data,
    content:         parsed.data.content         ?? null,
    seo_title:       parsed.data.seo_title       ?? null,
    seo_description: parsed.data.seo_description ?? null,
  });

  if (result.success) revalidatePath("/backstage/pages");
  return result;
}

export async function deletePageAction(id: string): Promise<{ success: boolean; error?: string }> {
  const result = await deletePage(id);
  if (result.success) revalidatePath("/backstage/pages");
  return result;
}
