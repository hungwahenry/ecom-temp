"use server";

import { revalidatePath } from "next/cache";
import { upsertSettings } from "./service";
import type { SettingKey } from "./types";

export async function savePaymentSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "stripe_enabled",         value: formData.get("stripe_enabled") as string },
    { key: "stripe_mode",            value: formData.get("stripe_mode") as string },
    { key: "stripe_publishable_key", value: (formData.get("stripe_publishable_key") as string) || null },
    { key: "stripe_secret_key",      value: (formData.get("stripe_secret_key") as string) || null },
    { key: "stripe_webhook_secret",  value: (formData.get("stripe_webhook_secret") as string) || null },
  ];

  const result = await upsertSettings(entries);
  if (result.success) revalidatePath("/settings");
  return result;
}
