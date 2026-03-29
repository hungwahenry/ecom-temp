import { getSocialSettings } from "@/features/settings/service";
import { SocialSettingsForm } from "@/features/settings/components/social-settings-form";

export default async function SocialSettingsPage() {
  const result = await getSocialSettings();
  const settings = result.success
    ? result.data
    : {
        social_instagram: null, social_facebook: null, social_twitter: null,
        social_tiktok: null, social_youtube: null, social_pinterest: null,
      };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold">Social Links</h2>
        <p className="text-muted-foreground text-sm">Social media URLs shown in the store footer.</p>
      </div>
      <SocialSettingsForm settings={settings} />
    </div>
  );
}
