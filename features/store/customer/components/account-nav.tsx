"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, MapPin, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { logoutAction } from "../auth/actions";

const navItems = [
  { href: "/account",           label: "Overview",  icon: LayoutDashboard },
  { href: "/account/orders",    label: "Orders",    icon: Package         },
  { href: "/account/addresses", label: "Addresses", icon: MapPin          },
  { href: "/account/profile",   label: "Profile",   icon: User            },
];

function isActive(pathname: string, href: string) {
  return href === "/account" ? pathname === "/account" : pathname.startsWith(href);
}

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav>
      {/* Mobile: horizontal tabs */}
      <div className="flex overflow-x-auto border-b border-border md:hidden">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center gap-1 border-b-2 px-3 py-3 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors ${
                active
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </div>

      {/* Desktop: vertical sidebar */}
      <div className="hidden md:flex md:flex-col md:gap-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Button
              key={href}
              variant={active ? "secondary" : "ghost"}
              className="w-full justify-start gap-2.5"
              asChild
            >
              <Link href={href}>
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </Link>
            </Button>
          );
        })}

        <Separator className="my-2" />

        <form action={logoutAction}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-2.5 text-muted-foreground hover:text-destructive"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign Out
          </Button>
        </form>
      </div>
    </nav>
  );
}
