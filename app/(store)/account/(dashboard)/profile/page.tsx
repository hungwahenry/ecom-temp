import { getProfile } from "@/features/store/customer/profile/service";
import { EditProfileForm } from "@/features/store/customer/profile/components/edit-profile-form";
import { ChangePasswordForm } from "@/features/store/customer/profile/components/change-password-form";

export default async function ProfilePage() {
  const profile = await getProfile();
  if (!profile) return null;

  return (
    <div className="flex flex-col gap-6">
      <EditProfileForm profile={profile} />
      <ChangePasswordForm />
    </div>
  );
}
