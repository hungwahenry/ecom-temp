import { redirect } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { getProfile } from "@/features/store/customer/profile/service";
import { AccountNav } from "@/features/store/customer/components/account-nav";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  if (!profile) redirect("/account/login");

  const displayName = [profile.first_name, profile.last_name].filter(Boolean).join(" ") || profile.email;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">My Account</p>
        <h1 className="mt-1 text-2xl font-black uppercase tracking-tight">{displayName}</h1>
        <p className="text-sm text-muted-foreground">{profile.email}</p>
      </div>

      <Separator className="mb-6" />

      <div className="flex flex-col gap-6 md:flex-row md:gap-10">
        {/* AccountNav renders mobile tabs + desktop sidebar — rendered ONCE */}
        <div className="shrink-0 md:w-48">
          <AccountNav />
        </div>

        {/* Content */}
        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
