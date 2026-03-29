import { StoreHeader } from "@/features/store/layout/header";
import { StoreFooter } from "@/features/store/layout/footer";
import { getSettings } from "@/features/settings/service";

const RADIUS: Record<string, string> = {
  none:    "0rem",
  sm:      "0.375rem",
  rounded: "0.625rem",
  full:    "1.25rem",
};

/** Returns #000000 or #ffffff — whichever contrasts better against the given hex color. */
function contrastColor(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  // Perceived luminance (ITU-R BT.601)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#000000" : "#ffffff";
}

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const result    = await getSettings(["theme_border_radius", "brand_primary_color", "brand_secondary_color"]);
  const s         = result.success ? result.data : {};
  const radius    = RADIUS[s.theme_border_radius ?? "rounded"] ?? "0.625rem";
  const primary   = s.brand_primary_color   ?? "#000000";
  const secondary = s.brand_secondary_color ?? "#ffffff";

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        "--radius":               radius,
        "--primary":              primary,
        "--primary-foreground":   contrastColor(primary),
        "--secondary":            secondary,
        "--secondary-foreground": contrastColor(secondary),
      } as React.CSSProperties}
    >
      <StoreHeader />
      <main className="flex-1 pt-16">{children}</main>
      <StoreFooter />
    </div>
  );
}
