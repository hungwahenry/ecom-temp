"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { getImageUrl } from "@/features/products/utils";

const NAV = [
  { href: "/products",    label: "Shop"        },
  { href: "/collections", label: "Collections" },
  { href: "/about",       label: "About"       },
];

type Props = {
  cartCount: number;
  storeName: string;
  logoPath: string | null;
};

export function StoreHeaderClient({ cartCount, storeName, logoPath }: Props) {
  const pathname               = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 10);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const solid  = scrolled || pathname !== "/";
  const linkCls = solid
    ? "text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
    : "text-white/70 hover:text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-zinc-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        <Link href="/" className={`transition-colors ${solid ? "" : "text-white"}`}>
          {logoPath ? (
            <Image
              src={getImageUrl(logoPath)}
              alt={storeName}
              height={32}
              width={120}
              className="h-8 w-auto object-contain"
            />
          ) : (
            <span className="text-lg font-black uppercase tracking-tight">{storeName}</span>
          )}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium uppercase tracking-wide transition-colors ${linkCls}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {[
            { href: "/account", icon: <User className="h-5 w-5" /> },
            { href: "/cart",    icon: <ShoppingBag className="h-5 w-5" />, badge: cartCount },
          ].map(({ href, icon, badge }) => (
            <Link
              key={href}
              href={href}
              className={`relative transition-colors ${linkCls}`}
            >
              {icon}
              {badge != null && badge > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
                  {badge > 9 ? "9+" : badge}
                </span>
              )}
            </Link>
          ))}

          <button
            className={`transition-colors md:hidden ${linkCls}`}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-b border-zinc-200 bg-white px-4 py-6 dark:border-zinc-800 dark:bg-zinc-950 md:hidden">
          <nav className="flex flex-col gap-4">
            {[...NAV, { href: "/account", label: "Account" }].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium uppercase tracking-wide text-zinc-600 dark:text-zinc-400"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
