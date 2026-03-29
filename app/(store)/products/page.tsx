import { getPublicProducts } from "@/features/store/products-page/service";
import { ProductCard } from "@/features/store/products-page/components/product-card";

export default async function ProductsPage() {
  const products = await getPublicProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">Browse</p>
        <h1 className="text-3xl font-black uppercase tracking-tight">All Products</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{products.length} item{products.length !== 1 ? "s" : ""}</p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center gap-3 border border-dashed border-zinc-200 dark:border-zinc-700">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">No products yet</p>
          <p className="text-xs text-zinc-300 dark:text-zinc-600">Check back soon for new drops.</p>
        </div>
      )}
    </div>
  );
}
