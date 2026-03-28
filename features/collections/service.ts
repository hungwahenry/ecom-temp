import { createClient } from "@/lib/supabase/server";
import type {
  Collection,
  CollectionInsert,
  CollectionResult,
  CollectionsResult,
  CollectionUpdate,
} from "./types";

export async function getCollections(): Promise<CollectionsResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .order("position", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Collection[] };
}

export async function getCollectionBySlug(slug: string): Promise<CollectionResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Collection };
}

export async function getCollectionById(id: string): Promise<CollectionResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Collection };
}

export async function createCollection(input: CollectionInsert): Promise<CollectionResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("collections")
    .insert(input)
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Collection };
}

export async function updateCollection(
  id: string,
  input: CollectionUpdate,
): Promise<CollectionResult> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("collections")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Collection };
}

export async function deleteCollection(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const { error } = await supabase.from("collections").delete().eq("id", id);

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function uploadCollectionImage(
  collectionId: string,
  file: File,
): Promise<{ success: true; path: string } | { success: false; error: string }> {
  const supabase = await createClient();

  const ext = file.name.split(".").pop();
  const path = `collections/${collectionId}/cover.${ext}`;

  const { error } = await supabase.storage.from("images").upload(path, file, {
    upsert: true,
    contentType: file.type,
  });

  if (error) return { success: false, error: error.message };
  return { success: true, path };
}

export async function deleteCollectionImage(path: string): Promise<void> {
  const supabase = await createClient();
  await supabase.storage.from("images").remove([path]);
}
