import {
  Geist_Mono,
  Inter,
  Geist,
  Manrope,
  Outfit,
  Playfair_Display,
} from "next/font/google";
import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider }   from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster }         from "@/components/ui/sonner";
import { cn }              from "@/lib/utils";
import { getSettings }     from "@/features/settings/service";
import { getImageUrl }     from "@/features/products/utils";

// ── Font loading ─────────────────────────────────────────────
const inter    = Inter({              subsets: ["latin"], variable: "--font-inter"    });
const geist    = Geist({              subsets: ["latin"], variable: "--font-geist"    });
const fontMono = Geist_Mono({         subsets: ["latin"], variable: "--font-mono"     });
const manrope  = Manrope({            subsets: ["latin"], variable: "--font-manrope"  });
const outfit   = Outfit({             subsets: ["latin"], variable: "--font-outfit"   });
const playfair = Playfair_Display({   subsets: ["latin"], variable: "--font-playfair" });


// ── SEO metadata (fetches independently — Next.js runs this separately) ──
export async function generateMetadata(): Promise<Metadata> {
  const result = await getSettings([
    "store_name", "seo_title_template", "seo_description",
    "seo_og_image_path", "brand_favicon_path",
  ]);
  const s = result.success ? result.data : {};

  const storeName   = s.store_name ?? "My Store";
  const description = s.seo_description    || undefined;
  const ogImagePath = s.seo_og_image_path  ?? null;
  const faviconPath = s.brand_favicon_path ?? null;

  const titleTemplate = s.seo_title_template
    ? s.seo_title_template.replace("{store_name}", storeName).replace("{page}", "%s")
    : `%s | ${storeName}`;

  return {
    title: { default: storeName, template: titleTemplate },
    description,
    ...(faviconPath && { icons: { icon: getImageUrl(faviconPath) } }),
    openGraph: {
      siteName: storeName,
      ...(description                && { description }),
      ...(ogImagePath                && { images: [getImageUrl(ogImagePath)] }),
    },
  };
}

// ── Root layout ──────────────────────────────────────────────
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Single query for all layout-level settings
  const result = await getSettings([
    "theme_font", "theme_dark_mode",
    "brand_primary_color", "brand_secondary_color",
    "seo_ga_id",
  ]);
  const s = result.success ? result.data : {};

  const fontClass = `theme-font-${s.theme_font ?? "inter"}`;
  const primary   = s.brand_primary_color   ?? "#000000";
  const secondary = s.brand_secondary_color ?? "#ffffff";
  const gaId      = s.seo_ga_id ?? null;

  const darkMode     = s.theme_dark_mode ?? "system";
  const nextDefault  = darkMode === "system" ? "system" : darkMode;
  const enableSystem = darkMode === "system";

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        inter.variable,
        geist.variable,
        manrope.variable,
        outfit.variable,
        playfair.variable,
        fontClass,
      )}
    >
      <body>
        {/* Dynamic CSS variables — injected inline so they're available before paint */}
        <style>{`:root { --brand-primary: ${primary}; --brand-secondary: ${secondary}; }`}</style>

        <ThemeProvider defaultTheme={nextDefault} enableSystem={enableSystem}>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster richColors closeButton position="bottom-right" />
        </ThemeProvider>

        {/* Google Analytics */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}</Script>
          </>
        )}
      </body>
    </html>
  );
}
