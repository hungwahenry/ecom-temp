import type { HomeMarqueeContent } from "@/features/settings/types";

export function HomeMarquee({ content }: { content: HomeMarqueeContent }) {
  const brands = content.brands.length > 0 ? content.brands : ["—"];
  const repeated = [...brands, ...brands];

  return (
    <div className="overflow-hidden border-y border-zinc-100 bg-white py-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap">
        {repeated.map((brand, i) => (
          <span
            key={i}
            className="px-10 text-xs font-bold uppercase tracking-[0.25em] text-zinc-300 dark:text-zinc-600"
          >
            {brand}
            <span className="ml-10 text-zinc-200 dark:text-zinc-700">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
