import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getImageUrl } from "@/features/products/utils";
import type { HomeHeroContent } from "@/features/settings/types";

export function HomeHero({ content }: { content: HomeHeroContent }) {
  const words  = content.heading.trim().split(" ");
  const main   = words.length > 1 ? words.slice(0, -1).join(" ") : content.heading;
  const accent = words.length > 1 ? words[words.length - 1] : null;

  return (
    <section className="relative -mt-16 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-6 pt-16 text-white">
      {content.imagePath && (
        <Image
          src={getImageUrl(content.imagePath)}
          alt="Hero background"
          fill
          className="object-cover opacity-40"
          priority
        />
      )}

      {content.bgText && (
        <span className="pointer-events-none absolute inset-y-0 right-0 select-none text-[20vw] font-black uppercase leading-none tracking-tighter text-white/[0.03]">
          {content.bgText}
        </span>
      )}

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        {content.badge && (
          <p className="mb-8 inline-block border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
            {content.badge}
          </p>
        )}

        <h1 className="text-[clamp(3.5rem,10vw,9rem)] font-black uppercase leading-none tracking-tighter">
          {main}
          {accent && (
            <>
              <br />
              <span className="text-white/30">{accent}</span>
            </>
          )}
        </h1>

        {content.subheading && (
          <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-white/50">
            {content.subheading}
          </p>
        )}

        {(content.ctaPrimaryText || content.ctaSecondaryText) && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {content.ctaPrimaryText && (
              <Link
                href={content.ctaPrimaryUrl}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-80"
              >
                {content.ctaPrimaryText}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {content.ctaSecondaryText && (
              <Link
                href={content.ctaSecondaryUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:border-white hover:text-white"
              >
                {content.ctaSecondaryText}
              </Link>
            )}
          </div>
        )}
      </div>

    </section>
  );
}
