import { redirect } from "next/navigation";
import { getProfile } from "@/features/store/customer/profile/service";
import { ResetPasswordForm } from "@/features/store/customer/auth/components/reset-password-form";

export default async function ResetPasswordPage() {
  const profile = await getProfile();
  if (!profile) redirect("/account/forgot-password");

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-black uppercase tracking-tight">New Password</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Choose a strong password for your account.
        </p>
      </div>
      <ResetPasswordForm />
    </div>
  );
}
