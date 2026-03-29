import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden bg-black px-4 text-white">
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-[22vw] font-black uppercase leading-none tracking-tighter text-white/[0.03]">
          STYLE
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-6 inline-block border border-white/20 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">
          New Season Drop
        </p>
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-black uppercase leading-none tracking-tighter">
          Wear Your
          <br />
          <span className="text-white/40">Story.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-md text-base text-white/50">
          Premium streetwear crafted for those who move different. Limited drops. No restocks.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-black transition-opacity hover:opacity-90"
          >
            Shop Now <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 border border-white/30 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-white"
          >
            Explore Collections
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-8 w-px bg-white/20" />
      </div>
    </section>
  );
}
