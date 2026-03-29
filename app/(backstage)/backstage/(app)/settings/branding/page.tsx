import { getBrandingSettings } from "@/features/settings/service";
import { BrandingSettingsForm } from "@/features/settings/components/branding-settings-form";

export default async function BrandingSettingsPage() {
  const result = await getBrandingSettings();
  const settings = result.success
    ? result.data
    : {
        brand_logo_path: null, brand_favicon_path: null,
        brand_primary_color: "#000000", brand_secondary_color: "#ffffff",
      };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold">Branding</h2>
        <p className="text-muted-foreground text-sm">Logo, favicon, and brand colors.</p>
      </div>
      <BrandingSettingsForm settings={settings} />
    </div>
  );
}
