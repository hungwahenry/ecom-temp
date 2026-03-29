export function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 px-4 py-32 text-white">
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <span className="absolute -right-8 top-1/2 -translate-y-1/2 text-[18vw] font-black uppercase leading-none tracking-tighter text-white/[0.03]">
          DROP
        </span>
      </div>
      <div className="relative mx-auto max-w-2xl text-center">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">
          Don&apos;t Miss Out
        </p>
        <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-none tracking-tighter">
          Next Drop
          <br />
          <span className="text-white/30">Coming Soon</span>
        </h2>
        <p className="mx-auto mt-6 max-w-sm text-white/50">
          Limited quantities. Sign up to get early access to our next exclusive release.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            placeholder="YOUR@EMAIL.COM"
            className="border border-white/20 bg-transparent px-6 py-3 text-sm font-medium uppercase tracking-widest text-white placeholder:text-white/30 focus:border-white focus:outline-none sm:w-72"
          />
          <button className="bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black transition-opacity hover:opacity-90">
            Notify Me
          </button>
        </div>
      </div>
    </section>
  );
}
