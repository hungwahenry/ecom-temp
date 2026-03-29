import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getImageUrl } from "@/features/products/utils";
import type { HomeAboutContent } from "@/features/settings/types";

export function HomeAbout({ content }: { content: HomeAboutContent }) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">

          <div>
            {content.label && (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                {content.label}
              </p>
            )}
            <h2 className="mb-8 text-4xl font-black uppercase leading-tight tracking-tight">
              {content.heading}
            </h2>
            {content.paragraph1 && (
              <p className="mb-4 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
                {content.paragraph1}
              </p>
            )}
            {content.paragraph2 && (
              <p className="mb-10 text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
                {content.paragraph2}
              </p>
            )}
            {content.linkText && content.linkUrl && (
              <Link
                href={content.linkUrl}
                className="inline-flex items-center gap-2 border-b border-black pb-1 text-xs font-bold uppercase tracking-widest transition-all hover:gap-3 dark:border-white"
              >
                {content.linkText}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <div className="relative aspect-square overflow-hidden">
            {content.imagePath ? (
              <Image
                src={getImageUrl(content.imagePath)}
                alt={content.heading}
                fill
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900">
                <span className="text-[6rem] font-black uppercase leading-none tracking-tighter text-zinc-300 dark:text-zinc-700">
                  MS
                </span>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
