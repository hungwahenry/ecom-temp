import { redirect } from "next/navigation";
import { getSession } from "@/features/auth/service";
import { AppSidebar } from "@/features/dashboard/components/app-sidebar";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default async function BackstageLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();

  if (!user) redirect("/backstage/login");
  if (user.email !== process.env.ADMIN_EMAIL) redirect("/");

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <DashboardHeader />
        <div className="flex flex-1 flex-col gap-4 p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
