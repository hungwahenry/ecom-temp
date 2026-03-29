const BRANDS = ["NIKE", "ADIDAS", "SUPREME", "PALACE", "CARHARTT", "STÜSSY", "KITH", "OFF-WHITE"];

export function HomeMarquee() {
  return (
    <div className="overflow-hidden border-y border-zinc-200 bg-white py-3 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex animate-[marquee_30s_linear_infinite] gap-0 whitespace-nowrap">
        {[...BRANDS, ...BRANDS].map((brand, i) => (
          <span key={i} className="px-8 text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
            {brand} <span className="text-zinc-200 dark:text-zinc-700">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
