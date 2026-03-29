import { createClient } from "@/lib/supabase/server";
import type { Address } from "../types";

export async function getAddresses(userId: string): Promise<Address[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("addresses")
    .select("*")
    .eq("user_id", userId)
    .order("is_default", { ascending: false });
  return (data ?? []) as Address[];
}

export async function upsertAddress(
  userId: string,
  input: Omit<Address, "id" | "user_id" | "created_at" | "updated_at">,
  id?: string,
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  if (input.is_default) {
    await supabase.from("addresses").update({ is_default: false }).eq("user_id", userId);
  }

  const payload = { ...input, user_id: userId };
  const query = id
    ? supabase.from("addresses").update(payload).eq("id", id)
    : supabase.from("addresses").insert(payload);

  const { error } = await query;
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function deleteAddress(id: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("addresses").delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}
