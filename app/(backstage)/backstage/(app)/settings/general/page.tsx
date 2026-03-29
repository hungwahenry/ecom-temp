import { getGeneralSettings } from "@/features/settings/service";
import { GeneralSettingsForm } from "@/features/settings/components/general-settings-form";

export default async function GeneralSettingsPage() {
  const result = await getGeneralSettings();
  const settings = result.success
    ? result.data
    : {
        store_name: "My Store", store_tagline: "", store_description: "",
        store_email: "", store_phone: "", store_address: "",
        store_timezone: "America/New_York",
      };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold">General</h2>
        <p className="text-muted-foreground text-sm">Basic information about your store.</p>
      </div>
      <GeneralSettingsForm settings={settings} />
    </div>
  );
}
