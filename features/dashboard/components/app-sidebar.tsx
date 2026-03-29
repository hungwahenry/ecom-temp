"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  Layers,
  FileText,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { logoutAction } from "@/features/auth/actions";
import { Button } from "@/components/ui/button";

const navGroups = [
  {
    label: null,
    items: [
      { title: "Overview", href: "/backstage", icon: LayoutDashboard },
    ],
  },
  {
    label: "Catalog",
    items: [
      { title: "Collections", href: "/backstage/collections", icon: Layers },
      { title: "Products",    href: "/backstage/products",    icon: Package },
    ],
  },
  {
    label: "Sales",
    items: [
      { title: "Orders",    href: "/backstage/orders",    icon: ShoppingCart },
      { title: "Customers", href: "/backstage/customers", icon: Users },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Analytics", href: "/backstage/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Content",
    items: [
      { title: "Pages", href: "/backstage/pages", icon: FileText },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Settings", href: "/backstage/settings", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/backstage") return pathname === "/backstage";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <span className="text-sm font-semibold tracking-tight">My Store</span>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group, i) => (
          <SidebarGroup key={i}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.title}>
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t p-3">
        <form action={logoutAction}>
          <Button variant="ghost" size="sm" className="w-full justify-start" type="submit">
            Sign out
          </Button>
        </form>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
