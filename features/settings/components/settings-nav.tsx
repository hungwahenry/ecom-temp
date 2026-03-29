"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  Globe,
  Home,
  Palette,
  Search,
  Share2,
  Store,
  Truck,
} from "lucide-react";

const navSections = [
  {
    label: "Store",
    items: [
      { title: "General",  href: "/backstage/settings/general",  icon: Store   },
      { title: "Branding", href: "/backstage/settings/branding", icon: Palette },
      { title: "Theme",    href: "/backstage/settings/theme",    icon: Globe   },
    ],
  },
  {
    label: "Content",
    items: [
      { title: "Homepage", href: "/backstage/settings/homepage", icon: Home    },
      { title: "SEO",      href: "/backstage/settings/seo",      icon: Search  },
      { title: "Social",   href: "/backstage/settings/social",   icon: Share2  },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Shipping",  href: "/backstage/settings/shipping",  icon: Truck      },
      { title: "Payments",  href: "/backstage/settings/payments",  icon: CreditCard },
    ],
  },
];

export function SettingsNav() {
  const pathname = usePathname();

  return (
    <nav className="w-52 shrink-0">
      <ul className="flex flex-col gap-6">
        {navSections.map((section) => (
          <li key={section.label}>
            <p className="text-muted-foreground mb-1.5 px-3 text-xs font-medium uppercase tracking-wider">
              {section.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {section.items.map(({ title, href, icon: Icon }) => {
                const isActive = pathname === href || pathname.startsWith(href + "/");
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  );
}
