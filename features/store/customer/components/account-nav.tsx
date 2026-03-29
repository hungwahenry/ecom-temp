"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, MapPin, User, LogOut } from "lucide-react";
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
      {/* Mobile: horizontal tabs + sign out */}
      <div className="md:hidden">
        <div className="flex overflow-x-auto border-b border-border">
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
          <form action={logoutAction} className="flex">
            <button
              type="submit"
              className="flex flex-1 flex-col items-center gap-1 border-b-2 border-transparent px-3 py-3 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap text-muted-foreground transition-colors hover:text-destructive"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              Sign Out
            </button>
          </form>
        </div>
      </div>

      {/* Desktop: vertical sidebar */}
      <div className="hidden md:flex md:flex-col md:gap-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          );
        })}

        <Separator className="my-2" />

        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-destructive"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign Out
          </button>
        </form>
      </div>
    </nav>
  );
}
