import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { Page, PageInsert, PageResult, PagesResult, PageUpdate } from "./types";

export async function getPages(): Promise<PagesResult> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("pages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Page[] };
}

export async function getPageById(id: string): Promise<PageResult> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("pages")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Page };
}

export async function getPublicPageBySlug(slug: string): Promise<Page | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("pages")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();
  return data as Page | null;
}

export async function createPage(input: PageInsert): Promise<PageResult> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("pages")
    .insert(input)
    .select()
    .single();
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Page };
}

export async function updatePage(id: string, input: PageUpdate): Promise<PageResult> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("pages")
    .update(input)
    .eq("id", id)
    .select()
    .single();
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as Page };
}

export async function deletePage(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = createAdminClient();
  const { error } = await supabase.from("pages").delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}
