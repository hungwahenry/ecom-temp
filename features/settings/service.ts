import { createAdminClient } from "@/lib/supabase/admin";
import type {
  BrandingSettings,
  GeneralSettings,
  HomeAboutContent,
  HomeBrandsContent,
  HomeCollectionsContent,
  HomeContent,
  HomeCtaContent,
  HomeFeaturedContent,
  HomeHeroContent,
  HomeMarqueeContent,
  PaymentSettings,
  SeoSettings,
  SettingKey,
  SettingsMap,
  ShippingSettings,
  SocialSettings,
  ThemeSettings,
} from "./types";
import {
  HOME_ABOUT_DEFAULTS,
  HOME_BRANDS_DEFAULTS,
  HOME_COLLECTIONS_DEFAULTS,
  HOME_CTA_DEFAULTS,
  HOME_FEATURED_DEFAULTS,
  HOME_HERO_DEFAULTS,
  HOME_MARQUEE_DEFAULTS,
} from "./types";

// ── Core CRUD ────────────────────────────────────────────────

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

// ── Helpers ──────────────────────────────────────────────────

function parseJson<T>(raw: string | null | undefined, defaults: T): T {
  if (!raw) return defaults;
  try {
    return { ...defaults, ...(JSON.parse(raw) as Partial<T>) };
  } catch {
    return defaults;
  }
}

function str(v: string | null | undefined, fallback = ""): string {
  return v ?? fallback;
}

// ── Typed getters ────────────────────────────────────────────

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

export async function getGeneralSettings(): Promise<
  { success: true; data: GeneralSettings } | { success: false; error: string }
> {
  const result = await getSettings([
    "store_name", "store_tagline", "store_description",
    "store_email", "store_phone", "store_address", "store_timezone",
  ]);
  if (!result.success) return result;
  const m = result.data;
  return {
    success: true,
    data: {
      store_name:        str(m.store_name, "My Store"),
      store_tagline:     str(m.store_tagline),
      store_description: str(m.store_description),
      store_email:       str(m.store_email),
      store_phone:       str(m.store_phone),
      store_address:     str(m.store_address),
      store_timezone:    str(m.store_timezone, "America/New_York"),
    },
  };
}

export async function getBrandingSettings(): Promise<
  { success: true; data: BrandingSettings } | { success: false; error: string }
> {
  const result = await getSettings([
    "brand_logo_path", "brand_favicon_path",
    "brand_primary_color", "brand_secondary_color",
  ]);
  if (!result.success) return result;
  const m = result.data;
  return {
    success: true,
    data: {
      brand_logo_path:       m.brand_logo_path       ?? null,
      brand_favicon_path:    m.brand_favicon_path     ?? null,
      brand_primary_color:   str(m.brand_primary_color,   "#000000"),
      brand_secondary_color: str(m.brand_secondary_color, "#ffffff"),
    },
  };
}

export async function getThemeSettings(): Promise<
  { success: true; data: ThemeSettings } | { success: false; error: string }
> {
  const result = await getSettings(["theme_font", "theme_border_radius", "theme_dark_mode"]);
  if (!result.success) return result;
  const m = result.data;
  return {
    success: true,
    data: {
      theme_font:          str(m.theme_font,          "inter"),
      theme_border_radius: str(m.theme_border_radius, "rounded"),
      theme_dark_mode:     str(m.theme_dark_mode,     "system"),
    },
  };
}

export async function getHomeContent(): Promise<HomeContent> {
  const result = await getSettings([
    "home_hero", "home_marquee", "home_featured",
    "home_collections", "home_brands", "home_cta", "home_about",
  ]);
  const m = result.success ? result.data : {};
  return {
    hero:        parseJson<HomeHeroContent>(m.home_hero,        HOME_HERO_DEFAULTS),
    marquee:     parseJson<HomeMarqueeContent>(m.home_marquee,  HOME_MARQUEE_DEFAULTS),
    featured:    parseJson<HomeFeaturedContent>(m.home_featured, HOME_FEATURED_DEFAULTS),
    collections: parseJson<HomeCollectionsContent>(m.home_collections, HOME_COLLECTIONS_DEFAULTS),
    brands:      parseJson<HomeBrandsContent>(m.home_brands,    HOME_BRANDS_DEFAULTS),
    cta:         parseJson<HomeCtaContent>(m.home_cta,          HOME_CTA_DEFAULTS),
    about:       parseJson<HomeAboutContent>(m.home_about,      HOME_ABOUT_DEFAULTS),
  };
}

export async function getSeoSettings(): Promise<
  { success: true; data: SeoSettings } | { success: false; error: string }
> {
  const result = await getSettings([
    "seo_title_template", "seo_description", "seo_og_image_path", "seo_ga_id",
  ]);
  if (!result.success) return result;
  const m = result.data;
  return {
    success: true,
    data: {
      seo_title_template: str(m.seo_title_template, "{page} | {store_name}"),
      seo_description:    str(m.seo_description),
      seo_og_image_path:  m.seo_og_image_path ?? null,
      seo_ga_id:          m.seo_ga_id         ?? null,
    },
  };
}

export async function getSocialSettings(): Promise<
  { success: true; data: SocialSettings } | { success: false; error: string }
> {
  const result = await getSettings([
    "social_instagram", "social_facebook", "social_twitter",
    "social_tiktok", "social_youtube", "social_pinterest",
  ]);
  if (!result.success) return result;
  const m = result.data;
  return {
    success: true,
    data: {
      social_instagram: m.social_instagram ?? null,
      social_facebook:  m.social_facebook  ?? null,
      social_twitter:   m.social_twitter   ?? null,
      social_tiktok:    m.social_tiktok    ?? null,
      social_youtube:   m.social_youtube   ?? null,
      social_pinterest: m.social_pinterest ?? null,
    },
  };
}

export async function getShippingSettings(): Promise<
  { success: true; data: ShippingSettings } | { success: false; error: string }
> {
  const result = await getSettings([
    "shipping_free_threshold", "shipping_flat_rate", "tax_rate",
  ]);
  if (!result.success) return result;
  const m = result.data;
  return {
    success: true,
    data: {
      shipping_free_threshold: m.shipping_free_threshold ? Number(m.shipping_free_threshold) : null,
      shipping_flat_rate:      Number(m.shipping_flat_rate ?? 0),
      tax_rate:                Number(m.tax_rate           ?? 0),
    },
  };
}

// ── Store name shortcut (used by header/footer) ──────────────
export async function getStoreName(): Promise<string> {
  const result = await getSettings(["store_name"]);
  if (!result.success) return "My Store";
  return result.data.store_name ?? "My Store";
}
