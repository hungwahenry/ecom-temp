import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "../../products-page/components/product-card";
import type { PublicProduct } from "../../products-page/types";

type Props = { products: PublicProduct[] };

export function HomeFeaturedProducts({ products }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
            Just Dropped
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight">New Arrivals</h2>
        </div>
        <Link
          href="/products"
          className="hidden items-center gap-1 text-sm font-semibold uppercase tracking-wide hover:underline sm:flex"
        >
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex h-48 items-center justify-center border border-dashed border-zinc-200 dark:border-zinc-700">
          <p className="text-sm text-zinc-400 dark:text-zinc-500">Products coming soon.</p>
        </div>
      )}

      <div className="mt-8 sm:hidden">
        <Link
          href="/products"
          className="flex items-center justify-center gap-1 text-sm font-semibold uppercase tracking-wide hover:underline"
        >
          View All <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
