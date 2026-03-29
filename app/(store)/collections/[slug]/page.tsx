import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import type { Metadata } from "next";
import { getPublicCollectionBySlug, getCollectionProducts } from "@/features/store/collections-page/service";
import { ProductCard } from "@/features/store/products-page/components/product-card";
import { getImageUrl } from "@/features/products/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getPublicCollectionBySlug(slug);
  return { title: collection?.name ?? "Collection" };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const collection = await getPublicCollectionBySlug(slug);
  if (!collection) notFound();

  const products = await getCollectionProducts(collection.id);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">

      <Link
        href="/collections"
        className="mb-10 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-zinc-400 transition-colors hover:text-black dark:text-zinc-500 dark:hover:text-white"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Collections
      </Link>

      {/* Header */}
      {collection.image_path ? (
        <div className="relative mb-12 h-56 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 sm:h-72">
          <Image
            src={getImageUrl(collection.image_path)}
            alt={collection.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <h1 className="text-5xl font-black uppercase leading-none tracking-tight text-white">
              {collection.name}
            </h1>
            {collection.description && (
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/60">
                {collection.description}
              </p>
            )}
            <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-white/40">
              {products.length} item{products.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      ) : (
        <div className="mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
            Collection
          </p>
          <h1 className="text-4xl font-black uppercase tracking-tight">{collection.name}</h1>
          {collection.description && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {collection.description}
            </p>
          )}
          <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
            {products.length} item{products.length !== 1 ? "s" : ""}
          </p>
        </div>
      )}

      {/* Products */}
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
          <p className="text-xs text-zinc-300 dark:text-zinc-600">Check back soon.</p>
          <Link
            href="/products"
            className="mt-2 text-xs font-semibold uppercase tracking-widest underline underline-offset-4"
          >
            Browse all products
          </Link>
        </div>
      )}

    </div>
  );
}
