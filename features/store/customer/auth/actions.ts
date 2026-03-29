"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { mergeCart } from "@/features/store/cart/service";
import { updateProfile } from "../profile/service";

const CART_COOKIE = "cart_id";

export async function loginAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const email      = formData.get("email") as string;
  const password   = formData.get("password") as string;
  const redirectTo = (formData.get("redirect_to") as string | null)?.trim() || "/account";

  if (!email || !password) return { success: false, error: "Email and password are required." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.message.toLowerCase().includes("email not confirmed")) {
      return { success: false, error: "Please confirm your email address before signing in." };
    }
    return { success: false, error: "Invalid email or password." };
  }

  const cookieStore = await cookies();
  const sessionCartId = cookieStore.get(CART_COOKIE)?.value;
  if (sessionCartId && data.user) {
    try {
      await mergeCart(sessionCartId, data.user.id);
    } catch {
      // Non-fatal
    }
    cookieStore.delete(CART_COOKIE);
  }

  redirect(redirectTo);
}

export async function registerAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string; emailConfirmationRequired?: boolean }> {
  const email     = formData.get("email") as string;
  const password  = formData.get("password") as string;
  const firstName = (formData.get("first_name") as string).trim();
  const lastName  = (formData.get("last_name") as string).trim();

  if (!email || !password) return { success: false, error: "Email and password are required." };
  if (!firstName || !lastName) return { success: false, error: "First and last name are required." };
  if (password.length < 8) return { success: false, error: "Password must be at least 8 characters." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { first_name: firstName, last_name: lastName },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/account`,
    },
  });

  if (error) return { success: false, error: error.message };

  if (!data.session) {
    return { success: true, emailConfirmationRequired: true };
  }

  if (data.user) {
    await updateProfile(data.user.id, { first_name: firstName, last_name: lastName, phone: null });
  }

  redirect("/account");
}

export async function forgotPasswordAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const email = (formData.get("email") as string).trim();
  if (!email) return { success: false, error: "Email is required." };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/account/reset-password`,
  });

  if (error) console.error("resetPasswordForEmail error:", error.message);
  return { success: true };
}

export async function resetPasswordAction(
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
  redirect("/account");
}

export async function logoutAction(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  const cookieStore = await cookies();
  cookieStore.delete(CART_COOKIE);
  redirect("/");
}
