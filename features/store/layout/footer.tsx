import Link from "next/link";
import Image from "next/image";
import { getSettings } from "@/features/settings/service";
import { getImageUrl } from "@/features/products/utils";
import { getPages } from "@/features/pages/service";

const NAV = {
  Shop:    [{ label: "All Products", href: "/products" }, { label: "Collections", href: "/collections" }, { label: "New Arrivals", href: "/products?sort=new" }],
  Account: [{ label: "My Account", href: "/account" }, { label: "Orders", href: "/account/orders" }, { label: "Addresses", href: "/account/addresses" }],
};

const SOCIAL_LABELS: Record<string, string> = {
  social_instagram: "Instagram",
  social_facebook:  "Facebook",
  social_twitter:   "X",
  social_tiktok:    "TikTok",
  social_youtube:   "YouTube",
  social_pinterest: "Pinterest",
};

function SocialIcon({ platform }: { platform: string }) {
  switch (platform) {
    case "social_instagram":
      return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>;
    case "social_facebook":
      return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
    case "social_twitter":
      return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
    case "social_tiktok":
      return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.05a8.22 8.22 0 0 0 4.8 1.54V7.14a4.85 4.85 0 0 1-1.03-.45z"/></svg>;
    case "social_youtube":
      return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;
    case "social_pinterest":
      return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/></svg>;
    default:
      return null;
  }
}

export async function StoreFooter() {
  const [result, pagesResult] = await Promise.all([
    getSettings([
      "store_name", "store_tagline", "store_description",
      "store_email", "store_phone", "store_address",
      "brand_logo_path",
      "social_instagram", "social_facebook", "social_twitter",
      "social_tiktok", "social_youtube", "social_pinterest",
    ]),
    getPages(),
  ]);

  const s = result.success ? result.data : {};
  const pages = pagesResult.success
    ? pagesResult.data.filter((p) => p.status === "published")
    : [];

  const storeName   = s.store_name        ?? "My Store";
  const tagline     = s.store_tagline     ?? "";
  const description = s.store_description ?? "";
  const email       = s.store_email       ?? "";
  const phone       = s.store_phone       ?? "";
  const address     = s.store_address     ?? "";
  const logoPath    = s.brand_logo_path   ?? null;

  const socialLinks = (["social_instagram","social_facebook","social_twitter","social_tiktok","social_youtube","social_pinterest"] as const)
    .map((key) => ({ key, url: s[key] ?? null }))
    .filter(({ url }) => !!url);

  const hasContact = email || phone || address;

  return (
    <footer className="border-t border-zinc-800 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className={`grid gap-12 ${hasContact ? "grid-cols-2 md:grid-cols-5" : "grid-cols-2 md:grid-cols-4"}`}>

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            {logoPath ? (
              <Image
                src={getImageUrl(logoPath)}
                alt={storeName}
                width={120}
                height={32}
                className="mb-3 h-7 w-auto object-contain brightness-0 invert"
              />
            ) : (
              <span className="text-base font-black uppercase tracking-tight">{storeName}</span>
            )}

            {tagline && (
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
                {tagline}
              </p>
            )}
            {description && (
              <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                {description}
              </p>
            )}

            {socialLinks.length > 0 && (
              <div className="mt-6 flex items-center gap-4">
                {socialLinks.map(({ key, url }) => (
                  <a
                    key={key}
                    href={url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={SOCIAL_LABELS[key]}
                    className="text-zinc-600 transition-colors hover:text-white"
                  >
                    <SocialIcon platform={key} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Nav columns */}
          {Object.entries(NAV).map(([section, items]) => (
            <div key={section}>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                {section}
              </h3>
              <ul className="flex flex-col gap-3">
                {items.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-zinc-400 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Dynamic pages column */}
          {pages.length > 0 && (
            <div>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Info
              </h3>
              <ul className="flex flex-col gap-3">
                {pages.map((page) => (
                  <li key={page.id}>
                    <Link href={`/pages/${page.slug}`} className="text-sm text-zinc-400 transition-colors hover:text-white">
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact */}
          {hasContact && (
            <div>
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Contact
              </h3>
              <ul className="flex flex-col gap-3">
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="text-sm text-zinc-400 transition-colors hover:text-white">
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone}`} className="text-sm text-zinc-400 transition-colors hover:text-white">
                      {phone}
                    </a>
                  </li>
                )}
                {address && (
                  <li>
                    <address className="text-sm not-italic leading-relaxed text-zinc-500">
                      {address}
                    </address>
                  </li>
                )}
              </ul>
            </div>
          )}

        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-zinc-900 pt-8 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} {storeName}. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
