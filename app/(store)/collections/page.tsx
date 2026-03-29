import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublicCollections } from "@/features/store/home/service";
import { getImageUrl } from "@/features/products/utils";

export const metadata: Metadata = {
  title: "Collections",
};

export default async function CollectionsPage() {
  const collections = await getPublicCollections();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">

      <div className="mb-12">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
          Browse
        </p>
        <h1 className="text-4xl font-black uppercase tracking-tight">Collections</h1>
      </div>

      {collections.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-3 border border-dashed border-zinc-200 dark:border-zinc-700">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            No collections yet
          </p>
          <Link
            href="/products"
            className="text-xs font-semibold uppercase tracking-widest underline underline-offset-4"
          >
            Browse all products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800"
            >
              {collection.image_path ? (
                <Image
                  src={getImageUrl(collection.image_path)}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-zinc-700 to-zinc-900" />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="text-lg font-black uppercase tracking-tight text-white">
                  {collection.name}
                </span>
                {collection.description && (
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/60">
                    {collection.description}
                  </p>
                )}
                <span className="mt-3 inline-flex w-fit items-center gap-1 border-b border-white/40 pb-0.5 text-[10px] font-bold uppercase tracking-widest text-white/70 transition-all group-hover:gap-2 group-hover:border-white group-hover:text-white">
                  Shop now
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

    </div>
  );
}
