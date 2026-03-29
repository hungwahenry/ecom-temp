import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "../../products-page/components/product-card";
import type { PublicProduct } from "../../products-page/types";
import type { HomeFeaturedContent } from "@/features/settings/types";

type Props = { products: PublicProduct[]; content: HomeFeaturedContent };

export function HomeFeaturedProducts({ products, content }: Props) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 flex items-end justify-between">
          <div>
            {content.label && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                {content.label}
              </p>
            )}
            <h2 className="text-3xl font-black uppercase tracking-tight">{content.heading}</h2>
          </div>
          {content.viewAllText && (
            <Link
              href="/products"
              className="hidden items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-500 transition-colors hover:text-black dark:hover:text-white sm:flex"
            >
              {content.viewAllText}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex h-60 items-center justify-center border border-dashed border-zinc-200 dark:border-zinc-800">
            <p className="text-sm text-zinc-400">Products coming soon.</p>
          </div>
        )}

        {content.viewAllText && (
          <div className="mt-10 sm:hidden">
            <Link
              href="/products"
              className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-500 hover:text-black dark:hover:text-white"
            >
              {content.viewAllText}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
