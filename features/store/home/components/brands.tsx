import type { HomeBrandsContent } from "@/features/settings/types";

export function HomeBrands({ content }: { content: HomeBrandsContent }) {
  if (content.brands.length === 0) return null;

  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">
          {content.label && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/30">
              {content.label}
            </p>
          )}
          <h2 className="text-3xl font-black uppercase tracking-tight">{content.heading}</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4">
          {content.brands.map((brand) => (
            <div
              key={brand}
              className="flex items-center justify-center border border-white/[0.07] py-10 text-sm font-black uppercase tracking-[0.2em] text-white/20 transition-colors duration-300 hover:text-white/50"
            >
              {brand}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
