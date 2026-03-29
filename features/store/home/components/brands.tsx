const BRANDS = ["NIKE", "ADIDAS", "SUPREME", "PALACE", "CARHARTT", "STÜSSY", "KITH", "OFF-WHITE"];

export function HomeBrands() {
  return (
    <section className="bg-black py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/40">
            Partnerships & Collabs
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight">Our Brands</h2>
        </div>
        <div className="grid grid-cols-2 gap-px border border-white/10 sm:grid-cols-4">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              className="flex items-center justify-center border border-white/10 py-8 text-sm font-black uppercase tracking-[0.25em] text-white/30 transition-colors hover:text-white/60"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
