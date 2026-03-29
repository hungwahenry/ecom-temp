import { redirect } from "next/navigation";
import { getProfile } from "@/features/store/customer/profile/service";
import { LoginForm } from "@/features/store/customer/auth/components/login-form";

interface Props {
  searchParams: Promise<{ error?: string; redirect?: string }>;
}

export default async function AccountLoginPage({ searchParams }: Props) {
  const profile = await getProfile();
  if (profile) redirect("/account");

  const { error, redirect: redirectTo } = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-black uppercase tracking-tight">Sign In</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Welcome back.</p>
      </div>
      {error === "link_expired" && (
        <div className="mb-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400">
          That reset link has expired or is invalid. Request a new one below.
        </div>
      )}
      <LoginForm redirectTo={redirectTo} />
    </div>
  );
}
