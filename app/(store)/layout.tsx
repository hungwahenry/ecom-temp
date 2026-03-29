import { StoreHeader } from "@/features/store/layout/header";
import { StoreFooter } from "@/features/store/layout/footer";
import { getSettings } from "@/features/settings/service";

const RADIUS: Record<string, string> = {
  none:    "0rem",
  sm:      "0.375rem",
  rounded: "0.625rem",
  full:    "1.25rem",
};

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const result = await getSettings(["theme_border_radius"]);
  const key    = result.success ? (result.data.theme_border_radius ?? "rounded") : "rounded";
  const radius = RADIUS[key] ?? "0.625rem";

  return (
    <div className="flex min-h-screen flex-col" style={{ "--radius": radius } as React.CSSProperties}>
      <StoreHeader />
      <main className="flex-1 pt-16">{children}</main>
      <StoreFooter />
    </div>
  );
}
