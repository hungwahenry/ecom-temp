"use server";

import { redirect } from "next/navigation";
import { loginSchema } from "./validation";
import { signIn, signOut } from "./service";
import type { AuthResult } from "./types";

export async function loginAction(formData: FormData): Promise<AuthResult> {
  const raw = {
    email:    formData.get("email"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const result = await signIn(parsed.data);
  if (!result.success) return result;

  redirect("/backstage");
}

export async function logoutAction(): Promise<void> {
  await signOut();
  redirect("/backstage/login");
}
