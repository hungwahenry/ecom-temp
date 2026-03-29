import { createClient } from "@/lib/supabase/server";
import type { Profile } from "../types";

export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return data as Profile | null;
}

export async function updateProfile(
  userId: string,
  input: { first_name: string; last_name: string; phone: string | null },
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update(input)
    .eq("id", userId);
  if (error) return { success: false, error: error.message };
  return { success: true };
}
