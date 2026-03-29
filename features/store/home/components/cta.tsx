import type { HomeCtaContent } from "@/features/settings/types";

export function HomeCTA({ content }: { content: HomeCtaContent }) {
  return (
    <section className="relative overflow-hidden bg-zinc-950 py-32 text-white">
      {content.bgText && (
        <span className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 select-none text-[16vw] font-black uppercase leading-none tracking-tighter text-white/[0.03]">
          {content.bgText}
        </span>
      )}

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        {content.label && (
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/30">
            {content.label}
          </p>
        )}

        <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-none tracking-tighter">
          {content.heading}
          {content.subheading && (
            <>
              <br />
              <span className="text-white/25">{content.subheading}</span>
            </>
          )}
        </h2>

        {content.body && (
          <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-white/40">
            {content.body}
          </p>
        )}

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full rounded-lg border border-white/20 bg-transparent px-6 py-3.5 text-sm text-white placeholder:text-white/25 focus:border-white/50 focus:outline-none sm:w-72"
          />
          <button className="w-full rounded-lg bg-primary px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-opacity hover:opacity-80 sm:w-auto">
            {content.buttonText || "Notify Me"}
          </button>
        </div>
      </div>
    </section>
  );
}
