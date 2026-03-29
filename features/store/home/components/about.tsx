import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeAbout() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
            Our Story
          </p>
          <h2 className="mb-6 text-4xl font-black uppercase leading-tight tracking-tight">
            Built From
            <br />
            The Streets Up.
          </h2>
          <p className="mb-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
            We started in a garage with nothing but a vision: create clothing that speaks to the
            culture without compromise. Every piece is designed with intention, cut for movement,
            and built to last.
          </p>
          <p className="mb-8 leading-relaxed text-zinc-600 dark:text-zinc-400">
            No mass production. No fast fashion. Just quality drops that mean something.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 border-b-2 border-black pb-0.5 text-sm font-bold uppercase tracking-widest transition-all hover:gap-3 dark:border-white"
          >
            Read Our Story <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-900">
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950">
            <span className="text-[80px] font-black uppercase leading-none tracking-tighter text-white/10">
              MS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
