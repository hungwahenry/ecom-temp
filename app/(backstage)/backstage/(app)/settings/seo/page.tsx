import { getSeoSettings } from "@/features/settings/service";
import { SeoSettingsForm } from "@/features/settings/components/seo-settings-form";

export default async function SeoSettingsPage() {
  const result = await getSeoSettings();
  const settings = result.success
    ? result.data
    : {
        seo_title_template: "{page} | {store_name}",
        seo_description: "",
        seo_og_image_path: null,
        seo_ga_id: null,
      };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold">SEO</h2>
        <p className="text-muted-foreground text-sm">Default meta tags, OG image, and analytics.</p>
      </div>
      <SeoSettingsForm settings={settings} />
    </div>
  );
}
