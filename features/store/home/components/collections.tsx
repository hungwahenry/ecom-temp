import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/features/products/utils";
import type { PublicCollection } from "../../collections-page/types";
import type { HomeCollectionsContent } from "@/features/settings/types";

type Props = { collections: PublicCollection[]; content: HomeCollectionsContent };

export function HomeCollections({ collections, content }: Props) {
  const visible = collections.slice(0, content.limit);
  if (visible.length === 0) return null;

  return (
    <section className="bg-zinc-50 py-24 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12">
          {content.label && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
              {content.label}
            </p>
          )}
          <h2 className="text-3xl font-black uppercase tracking-tight">{content.heading}</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((collection) => (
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
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-zinc-700 to-zinc-900" />
              )}
              <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/50" />
              <div className="absolute inset-0 flex items-end p-5">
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
