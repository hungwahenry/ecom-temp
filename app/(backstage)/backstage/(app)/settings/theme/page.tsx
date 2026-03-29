import { getThemeSettings } from "@/features/settings/service";
import { ThemeSettingsForm } from "@/features/settings/components/theme-settings-form";

export default async function ThemeSettingsPage() {
  const result = await getThemeSettings();
  const settings = result.success
    ? result.data
    : { theme_font: "inter", theme_border_radius: "rounded", theme_dark_mode: "system" };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold">Theme</h2>
        <p className="text-muted-foreground text-sm">Font, border radius, and dark mode preferences. Apply selections in your global CSS to take effect.</p>
      </div>
      <ThemeSettingsForm settings={settings} />
    </div>
  );
}
