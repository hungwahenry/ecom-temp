"use server";

import { revalidatePath } from "next/cache";
import { upsertSettings } from "./service";
import type { SettingKey } from "./types";

// ── Helpers ──────────────────────────────────────────────────

function str(fd: FormData, key: string): string | null {
  return (fd.get(key) as string) || null;
}

function revalidateAll(settingsPath: string) {
  revalidatePath(settingsPath);
  revalidatePath("/");
}

// ── Payments ─────────────────────────────────────────────────

export async function savePaymentSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "stripe_enabled",         value: formData.get("stripe_enabled") as string },
    { key: "stripe_mode",            value: formData.get("stripe_mode") as string },
    { key: "stripe_publishable_key", value: str(formData, "stripe_publishable_key") },
    { key: "stripe_secret_key",      value: str(formData, "stripe_secret_key") },
    { key: "stripe_webhook_secret",  value: str(formData, "stripe_webhook_secret") },
  ];

  const result = await upsertSettings(entries);
  if (result.success) revalidatePath("/backstage/settings/payments");
  return result;
}

// ── General ──────────────────────────────────────────────────

export async function saveGeneralSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "store_name",        value: str(formData, "store_name") },
    { key: "store_tagline",     value: str(formData, "store_tagline") },
    { key: "store_description", value: str(formData, "store_description") },
    { key: "store_email",       value: str(formData, "store_email") },
    { key: "store_phone",       value: str(formData, "store_phone") },
    { key: "store_address",     value: str(formData, "store_address") },
    { key: "store_timezone",    value: str(formData, "store_timezone") },
  ];

  const result = await upsertSettings(entries);
  if (result.success) revalidateAll("/backstage/settings/general");
  return result;
}

// ── Branding ─────────────────────────────────────────────────

export async function saveBrandingSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "brand_logo_path",       value: str(formData, "brand_logo_path") },
    { key: "brand_favicon_path",    value: str(formData, "brand_favicon_path") },
    { key: "brand_primary_color",   value: str(formData, "brand_primary_color") },
    { key: "brand_secondary_color", value: str(formData, "brand_secondary_color") },
  ];

  const result = await upsertSettings(entries);
  if (result.success) revalidateAll("/backstage/settings/branding");
  return result;
}

// ── Theme ────────────────────────────────────────────────────

export async function saveThemeSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "theme_font",          value: str(formData, "theme_font") },
    { key: "theme_border_radius", value: str(formData, "theme_border_radius") },
    { key: "theme_dark_mode",     value: str(formData, "theme_dark_mode") },
  ];

  const result = await upsertSettings(entries);
  if (result.success) revalidateAll("/backstage/settings/theme");
  return result;
}

// ── Homepage sections ─────────────────────────────────────────

export async function saveHomeHeroAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const content = JSON.stringify({
    badge:            formData.get("badge")            ?? "",
    heading:          formData.get("heading")          ?? "",
    subheading:       formData.get("subheading")       ?? "",
    ctaPrimaryText:   formData.get("ctaPrimaryText")   ?? "",
    ctaPrimaryUrl:    formData.get("ctaPrimaryUrl")    ?? "/products",
    ctaSecondaryText: formData.get("ctaSecondaryText") ?? "",
    ctaSecondaryUrl:  formData.get("ctaSecondaryUrl")  ?? "/collections",
    bgText:           formData.get("bgText")           ?? "",
    imagePath:        str(formData, "imagePath"),
  });
  const result = await upsertSettings([{ key: "home_hero", value: content }]);
  if (result.success) revalidateAll("/backstage/settings/homepage");
  return result;
}

export async function saveHomeMarqueeAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const raw = (formData.get("brands") as string) ?? "";
  const brands = raw.split(",").map((b) => b.trim()).filter(Boolean);
  const content = JSON.stringify({ brands });
  const result = await upsertSettings([{ key: "home_marquee", value: content }]);
  if (result.success) revalidateAll("/backstage/settings/homepage");
  return result;
}

export async function saveHomeFeaturedAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const content = JSON.stringify({
    label:       formData.get("label")       ?? "",
    heading:     formData.get("heading")     ?? "",
    limit:       Number(formData.get("limit") ?? 4),
    viewAllText: formData.get("viewAllText") ?? "View All",
  });
  const result = await upsertSettings([{ key: "home_featured", value: content }]);
  if (result.success) revalidateAll("/backstage/settings/homepage");
  return result;
}

export async function saveHomeCollectionsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const content = JSON.stringify({
    label:   formData.get("label")   ?? "",
    heading: formData.get("heading") ?? "",
    limit:   Number(formData.get("limit") ?? 4),
  });
  const result = await upsertSettings([{ key: "home_collections", value: content }]);
  if (result.success) revalidateAll("/backstage/settings/homepage");
  return result;
}

export async function saveHomeBrandsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const raw = (formData.get("brands") as string) ?? "";
  const brands = raw.split(",").map((b) => b.trim()).filter(Boolean);
  const content = JSON.stringify({
    label:   formData.get("label")   ?? "",
    heading: formData.get("heading") ?? "",
    brands,
  });
  const result = await upsertSettings([{ key: "home_brands", value: content }]);
  if (result.success) revalidateAll("/backstage/settings/homepage");
  return result;
}

export async function saveHomeCtaAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const content = JSON.stringify({
    label:      formData.get("label")      ?? "",
    heading:    formData.get("heading")    ?? "",
    subheading: formData.get("subheading") ?? "",
    body:       formData.get("body")       ?? "",
    buttonText: formData.get("buttonText") ?? "",
    bgText:     formData.get("bgText")     ?? "",
  });
  const result = await upsertSettings([{ key: "home_cta", value: content }]);
  if (result.success) revalidateAll("/backstage/settings/homepage");
  return result;
}

export async function saveHomeAboutAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const content = JSON.stringify({
    label:      formData.get("label")      ?? "",
    heading:    formData.get("heading")    ?? "",
    paragraph1: formData.get("paragraph1") ?? "",
    paragraph2: formData.get("paragraph2") ?? "",
    linkText:   formData.get("linkText")   ?? "",
    linkUrl:    formData.get("linkUrl")    ?? "",
    imagePath:  str(formData, "imagePath"),
  });
  const result = await upsertSettings([{ key: "home_about", value: content }]);
  if (result.success) revalidateAll("/backstage/settings/homepage");
  return result;
}

// ── SEO ──────────────────────────────────────────────────────

export async function saveSeoSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "seo_title_template", value: str(formData, "seo_title_template") },
    { key: "seo_description",    value: str(formData, "seo_description") },
    { key: "seo_og_image_path",  value: str(formData, "seo_og_image_path") },
    { key: "seo_ga_id",          value: str(formData, "seo_ga_id") },
  ];
  const result = await upsertSettings(entries);
  if (result.success) revalidatePath("/backstage/settings/seo");
  return result;
}

// ── Social ───────────────────────────────────────────────────

export async function saveSocialSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "social_instagram", value: str(formData, "social_instagram") },
    { key: "social_facebook",  value: str(formData, "social_facebook") },
    { key: "social_twitter",   value: str(formData, "social_twitter") },
    { key: "social_tiktok",    value: str(formData, "social_tiktok") },
    { key: "social_youtube",   value: str(formData, "social_youtube") },
    { key: "social_pinterest", value: str(formData, "social_pinterest") },
  ];
  const result = await upsertSettings(entries);
  if (result.success) revalidateAll("/backstage/settings/social");
  return result;
}

// ── Shipping ─────────────────────────────────────────────────

export async function saveShippingSettingsAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const threshold = str(formData, "shipping_free_threshold");
  const entries: { key: SettingKey; value: string | null }[] = [
    { key: "shipping_free_threshold", value: threshold ? String(Number(threshold)) : null },
    { key: "shipping_flat_rate",      value: String(Number(formData.get("shipping_flat_rate") ?? 0)) },
    { key: "tax_rate",                value: String(Number(formData.get("tax_rate") ?? 0)) },
  ];
  const result = await upsertSettings(entries);
  if (result.success) revalidateAll("/backstage/settings/shipping");
  return result;
}
