import Link from "next/link";

const links = {
  Shop:    [{ label: "All Products", href: "/products" }, { label: "Collections", href: "/collections" }, { label: "New Arrivals", href: "/products?sort=new" }],
  Account: [{ label: "My Account", href: "/account" }, { label: "Orders", href: "/account/orders" }, { label: "Addresses", href: "/account/addresses" }],
  Help:    [{ label: "FAQ", href: "/faq" }, { label: "Shipping", href: "/shipping" }, { label: "Returns", href: "/returns" }, { label: "Contact", href: "/contact" }],
};

export function StoreFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-black text-white dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="text-xl font-black uppercase tracking-tight">MYSTORE</span>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Built for those who move different. Premium streetwear for the culture.
            </p>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {section}
              </h3>
              <ul className="flex flex-col gap-2">
                {items.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-zinc-300 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 sm:flex-row">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} MYSTORE. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`} className="text-xs text-zinc-500 hover:text-zinc-300">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
