import { createAdminClient } from "@/lib/supabase/admin";
import type { PaymentSettings, SettingKey, SettingsMap } from "./types";

export async function getSettings(
  keys: SettingKey[],
): Promise<{ success: true; data: SettingsMap } | { success: false; error: string }> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("settings")
    .select("key, value")
    .in("key", keys);

  if (error) return { success: false, error: error.message };

  const map: SettingsMap = {};
  for (const row of data) {
    map[row.key as SettingKey] = row.value;
  }
  return { success: true, data: map };
}

export async function upsertSettings(
  entries: { key: SettingKey; value: string | null }[],
): Promise<{ success: boolean; error?: string }> {
  const supabase = createAdminClient();

  const { error } = await supabase
    .from("settings")
    .upsert(entries, { onConflict: "key" });

  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function getPaymentSettings(): Promise<
  { success: true; data: PaymentSettings } | { success: false; error: string }
> {
  const result = await getSettings([
    "stripe_enabled",
    "stripe_mode",
    "stripe_publishable_key",
    "stripe_secret_key",
    "stripe_webhook_secret",
  ]);

  if (!result.success) return result;

  const m = result.data;
  return {
    success: true,
    data: {
      stripe_enabled:         m.stripe_enabled === "true",
      stripe_mode:            (m.stripe_mode as "test" | "live") ?? "test",
      stripe_publishable_key: m.stripe_publishable_key ?? null,
      stripe_secret_key:      m.stripe_secret_key      ?? null,
      stripe_webhook_secret:  m.stripe_webhook_secret  ?? null,
    },
  };
}
