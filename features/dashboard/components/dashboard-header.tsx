"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

type RouteConfig = {
  match: (pathname: string) => boolean;
  label: string | ((pathname: string) => string);
};

const routes: RouteConfig[] = [
  { match: (p) => p === "/backstage",                                    label: "Overview" },
  { match: (p) => p === "/backstage/collections",                        label: "Collections" },
  { match: (p) => p === "/backstage/collections/new",                    label: "New Collection" },
  { match: (p) => /^\/backstage\/collections\/[^/]+\/edit$/.test(p),    label: "Edit Collection" },
  { match: (p) => p === "/backstage/products",                           label: "Products" },
  { match: (p) => p === "/backstage/products/new",                       label: "New Product" },
  { match: (p) => /^\/backstage\/products\/[^/]+\/edit$/.test(p),       label: "Edit Product" },
  { match: (p) => p === "/backstage/orders",                             label: "Orders" },
  { match: (p) => /^\/backstage\/orders\/[^/]+$/.test(p),               label: "Order Details" },
  { match: (p) => p === "/backstage/customers",                          label: "Customers" },
  { match: (p) => /^\/backstage\/customers\/[^/]+$/.test(p),            label: "Customer Details" },
  { match: (p) => p === "/backstage/analytics",                          label: "Analytics" },
  { match: (p) => p === "/backstage/pages",                              label: "Pages" },
  { match: (p) => p === "/backstage/pages/new",                          label: "New Page" },
  { match: (p) => /^\/backstage\/pages\/[^/]+\/edit$/.test(p),          label: "Edit Page" },
  { match: (p) => p.startsWith("/backstage/settings"),                   label: "Settings" },
];

export function DashboardHeader() {
  const pathname = usePathname();
  const route = routes.find((r) => r.match(pathname));
  const title =
    typeof route?.label === "function"
      ? route.label(pathname)
      : (route?.label ?? "Dashboard");

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-4" />
      <span className="text-sm font-medium">{title}</span>
    </header>
  );
}
