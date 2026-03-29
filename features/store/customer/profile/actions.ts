"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getProfile, updateProfile } from "./service";

export async function updateProfileAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const firstName = (formData.get("first_name") as string).trim();
  const lastName  = (formData.get("last_name") as string).trim();
  const phone     = (formData.get("phone") as string).trim() || null;

  if (!firstName || !lastName) return { success: false, error: "First and last name are required." };

  const profile = await getProfile();
  if (!profile) return { success: false, error: "Not authenticated." };

  const result = await updateProfile(profile.id, { first_name: firstName, last_name: lastName, phone });
  if (!result.success) return result;

  revalidatePath("/account");
  return { success: true };
}

export async function changePasswordAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const password = formData.get("password") as string;
  const confirm  = formData.get("confirm_password") as string;

  if (!password || !confirm) return { success: false, error: "Both fields are required." };
  if (password.length < 8) return { success: false, error: "Password must be at least 8 characters." };
  if (password !== confirm) return { success: false, error: "Passwords do not match." };

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) return { success: false, error: error.message };
  return { success: true };
}
