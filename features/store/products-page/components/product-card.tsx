import Image from "next/image";
import Link from "next/link";
import { getImageUrl } from "@/features/products/utils";
import type { PublicProduct } from "../types";

type Props = { product: PublicProduct };

export function ProductCard({ product }: Props) {
  const cover = product.images.find((i) => i.position === 0) ?? product.images[0];
  const isOutOfStock = product.track_inventory && product.quantity === 0 && !product.allow_overselling;

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {cover ? (
          <Image
            src={getImageUrl(cover.path)}
            alt={cover.alt ?? product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">No image</span>
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-black dark:bg-zinc-900 dark:text-white">
              Sold Out
            </span>
          </div>
        )}

        {product.compare_at_price && product.compare_at_price > product.price && (
          <div className="absolute left-3 top-3">
            <span className="bg-black px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
              Sale
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <p className="text-sm font-medium leading-tight group-hover:underline">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">${Number(product.price).toFixed(2)}</span>
          {product.compare_at_price && product.compare_at_price > product.price && (
            <span className="text-xs text-zinc-400 line-through dark:text-zinc-500">
              ${Number(product.compare_at_price).toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
