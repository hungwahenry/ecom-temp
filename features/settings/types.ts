// ── Setting keys ─────────────────────────────────────────────
export type SettingKey =
  // Stripe / payments
  | "stripe_enabled"
  | "stripe_mode"
  | "stripe_publishable_key"
  | "stripe_secret_key"
  | "stripe_webhook_secret"
  // Store general
  | "store_name"
  | "store_tagline"
  | "store_description"
  | "store_email"
  | "store_phone"
  | "store_address"
  | "store_timezone"
  // Branding
  | "brand_logo_path"
  | "brand_favicon_path"
  | "brand_primary_color"
  | "brand_secondary_color"
  // Theme
  | "theme_font"
  | "theme_border_radius"
  | "theme_dark_mode"
  // Homepage sections (stored as JSON strings)
  | "home_hero"
  | "home_marquee"
  | "home_featured"
  | "home_collections"
  | "home_brands"
  | "home_cta"
  | "home_about"
  // SEO
  | "seo_title_template"
  | "seo_description"
  | "seo_og_image_path"
  | "seo_ga_id"
  // Social
  | "social_instagram"
  | "social_facebook"
  | "social_twitter"
  | "social_tiktok"
  | "social_youtube"
  | "social_pinterest"
  // Shipping
  | "shipping_free_threshold"
  | "shipping_flat_rate"
  | "tax_rate";

export type Setting = {
  key: SettingKey;
  value: string | null;
  updated_at: string;
};

export type SettingsMap = Partial<Record<SettingKey, string | null>>;

// ── Payments ─────────────────────────────────────────────────
export type PaymentSettings = {
  stripe_enabled: boolean;
  stripe_mode: "test" | "live";
  stripe_publishable_key: string | null;
  stripe_secret_key: string | null;
  stripe_webhook_secret: string | null;
};

// ── General ──────────────────────────────────────────────────
export type GeneralSettings = {
  store_name: string;
  store_tagline: string;
  store_description: string;
  store_email: string;
  store_phone: string;
  store_address: string;
  store_timezone: string;
};

// ── Branding ─────────────────────────────────────────────────
export type BrandingSettings = {
  brand_logo_path: string | null;
  brand_favicon_path: string | null;
  brand_primary_color: string;
  brand_secondary_color: string;
};

// ── Theme ────────────────────────────────────────────────────
export type ThemeSettings = {
  theme_font: string;
  theme_border_radius: string;
  theme_dark_mode: string;
};

// ── Homepage section content types ───────────────────────────
export type HomeHeroContent = {
  badge: string;
  heading: string;
  subheading: string;
  ctaPrimaryText: string;
  ctaPrimaryUrl: string;
  ctaSecondaryText: string;
  ctaSecondaryUrl: string;
  bgText: string;
  imagePath: string | null;
};

export type HomeMarqueeContent = {
  brands: string[];
};

export type HomeFeaturedContent = {
  label: string;
  heading: string;
  limit: number;
  viewAllText: string;
};

export type HomeCollectionsContent = {
  label: string;
  heading: string;
  limit: number;
};

export type HomeBrandsContent = {
  label: string;
  heading: string;
  brands: string[];
};

export type HomeCtaContent = {
  label: string;
  heading: string;
  subheading: string;
  body: string;
  buttonText: string;
  bgText: string;
};

export type HomeAboutContent = {
  label: string;
  heading: string;
  paragraph1: string;
  paragraph2: string;
  linkText: string;
  linkUrl: string;
  imagePath: string | null;
};

export type HomeContent = {
  hero: HomeHeroContent;
  marquee: HomeMarqueeContent;
  featured: HomeFeaturedContent;
  collections: HomeCollectionsContent;
  brands: HomeBrandsContent;
  cta: HomeCtaContent;
  about: HomeAboutContent;
};

// ── SEO ──────────────────────────────────────────────────────
export type SeoSettings = {
  seo_title_template: string;
  seo_description: string;
  seo_og_image_path: string | null;
  seo_ga_id: string | null;
};

// ── Social ───────────────────────────────────────────────────
export type SocialSettings = {
  social_instagram: string | null;
  social_facebook: string | null;
  social_twitter: string | null;
  social_tiktok: string | null;
  social_youtube: string | null;
  social_pinterest: string | null;
};

// ── Shipping ─────────────────────────────────────────────────
export type ShippingSettings = {
  shipping_free_threshold: number | null;
  shipping_flat_rate: number;
  tax_rate: number;
};

// ── Defaults ─────────────────────────────────────────────────
export const HOME_HERO_DEFAULTS: HomeHeroContent = {
  badge: "New Season Drop",
  heading: "Wear Your Story.",
  subheading: "Premium streetwear crafted for those who move different. Limited drops. No restocks.",
  ctaPrimaryText: "Shop Now",
  ctaPrimaryUrl: "/products",
  ctaSecondaryText: "Explore Collections",
  ctaSecondaryUrl: "/collections",
  bgText: "STYLE",
  imagePath: null,
};

export const HOME_MARQUEE_DEFAULTS: HomeMarqueeContent = {
  brands: ["NIKE", "ADIDAS", "SUPREME", "PALACE", "CARHARTT", "STÜSSY", "KITH", "OFF-WHITE"],
};

export const HOME_FEATURED_DEFAULTS: HomeFeaturedContent = {
  label: "Just Dropped",
  heading: "New Arrivals",
  limit: 4,
  viewAllText: "View All",
};

export const HOME_COLLECTIONS_DEFAULTS: HomeCollectionsContent = {
  label: "Browse by Category",
  heading: "Collections",
  limit: 4,
};

export const HOME_BRANDS_DEFAULTS: HomeBrandsContent = {
  label: "Partnerships & Collabs",
  heading: "Our Brands",
  brands: ["NIKE", "ADIDAS", "SUPREME", "PALACE", "CARHARTT", "STÜSSY", "KITH", "OFF-WHITE"],
};

export const HOME_CTA_DEFAULTS: HomeCtaContent = {
  label: "Don't Miss Out",
  heading: "Next Drop",
  subheading: "Coming Soon",
  body: "Limited quantities. Sign up to get early access to our next exclusive release.",
  buttonText: "Notify Me",
  bgText: "DROP",
};

export const HOME_ABOUT_DEFAULTS: HomeAboutContent = {
  label: "Our Story",
  heading: "Built From The Streets Up.",
  paragraph1: "We started in a garage with nothing but a vision: create clothing that speaks to the culture without compromise. Every piece is designed with intention, cut for movement, and built to last.",
  paragraph2: "No mass production. No fast fashion. Just quality drops that mean something.",
  linkText: "Read Our Story",
  linkUrl: "/about",
  imagePath: null,
};
