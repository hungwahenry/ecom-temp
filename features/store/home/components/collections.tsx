import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/features/products/utils";
import type { PublicCollection } from "../../collections-page/types";

type Props = { collections: PublicCollection[] };

export function HomeCollections({ collections }: Props) {
  if (collections.length === 0) return null;

  return (
    <section className="bg-zinc-50 py-20 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
            Browse by Category
          </p>
          <h2 className="text-3xl font-black uppercase tracking-tight">Collections</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {collections.slice(0, 4).map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group relative aspect-square overflow-hidden bg-zinc-200 dark:bg-zinc-800"
            >
              {collection.image_path ? (
                <Image
                  src={getImageUrl(collection.image_path)}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-zinc-800 to-zinc-900" />
              )}
              <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
              <div className="absolute inset-0 flex items-end p-4">
                <span className="text-sm font-bold uppercase tracking-wide text-white">
                  {collection.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
