"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

type RouteConfig = {
  match: (pathname: string) => boolean;
  label: string | ((pathname: string) => string);
};

const routes: RouteConfig[] = [
  { match: (p) => p === "/",                              label: "Overview" },
  { match: (p) => p === "/collections",                  label: "Collections" },
  { match: (p) => p === "/collections/new",              label: "New Collection" },
  { match: (p) => /^\/collections\/[^/]+\/edit$/.test(p), label: "Edit Collection" },
  { match: (p) => p === "/products",                     label: "Products" },
  { match: (p) => p === "/products/new",                 label: "New Product" },
  { match: (p) => /^\/products\/[^/]+\/edit$/.test(p),  label: "Edit Product" },
  { match: (p) => p === "/orders",                       label: "Orders" },
  { match: (p) => /^\/orders\/[^/]+$/.test(p),          label: "Order Details" },
  { match: (p) => p === "/customers",                    label: "Customers" },
  { match: (p) => /^\/customers\/[^/]+$/.test(p),       label: "Customer Details" },
  { match: (p) => p === "/analytics",                    label: "Analytics" },
  { match: (p) => p === "/settings",                     label: "Settings" },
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
