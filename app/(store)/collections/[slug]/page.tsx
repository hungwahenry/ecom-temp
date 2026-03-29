import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { getPublicCollectionBySlug, getCollectionProducts } from "@/features/store/collections-page/service";
import { ProductCard } from "@/features/store/products-page/components/product-card";
import { getImageUrl } from "@/features/products/utils";

type Props = { params: Promise<{ slug: string }> };

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getPublicCollectionBySlug(slug);
  if (!collection) notFound();

  const products = await getCollectionProducts(collection.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-black dark:text-zinc-500 dark:hover:text-white"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back
      </Link>

      {/* Collection header */}
      <div className="mb-10">
        {collection.image_path && (
          <div className="relative mb-8 h-48 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 sm:h-64">
            <Image
              src={getImageUrl(collection.image_path)}
              alt={collection.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-end p-6">
              <h1 className="text-4xl font-black uppercase tracking-tight text-white">
                {collection.name}
              </h1>
            </div>
          </div>
        )}

        {!collection.image_path && (
          <>
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
              Collection
            </p>
            <h1 className="text-3xl font-black uppercase tracking-tight">{collection.name}</h1>
          </>
        )}

        {collection.description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            {collection.description}
          </p>
        )}
        <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
          {products.length} item{products.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Products grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center gap-3 border border-dashed border-zinc-200 dark:border-zinc-700">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            No products in this collection
          </p>
          <p className="text-xs text-zinc-300 dark:text-zinc-600">Check back soon for new drops.</p>
          <Link href="/products" className="mt-2 text-xs font-semibold uppercase tracking-widest underline underline-offset-4">
            Browse all products
          </Link>
        </div>
      )}
    </div>
  );
}
