import { redirect } from "next/navigation";
import { getProfile } from "@/features/store/customer/profile/service";
import { RegisterForm } from "@/features/store/customer/auth/components/register-form";

export default async function RegisterPage() {
  const profile = await getProfile();
  if (profile) redirect("/account");

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-black uppercase tracking-tight">Create Account</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Join the movement.</p>
      </div>
      <RegisterForm />
    </div>
  );
}
