import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getPublicProductBySlug } from "@/features/store/products-page/service";
import { getImageUrl } from "@/features/products/utils";
import { AddToCartButton } from "@/features/store/cart/components/add-to-cart-button";

type Props = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);
  if (!product) notFound();

  const images = [...product.images].sort((a, b) => a.position - b.position);
  const cover = images[0];
  const isOutOfStock = product.track_inventory && product.quantity === 0 && !product.allow_overselling;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link
        href="/products"
        className="mb-8 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-black dark:text-zinc-500 dark:hover:text-white"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back to products
      </Link>

      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        {/* Images */}
        <div className="flex flex-col gap-3">
          <div className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800">
            {cover ? (
              <Image
                src={getImageUrl(cover.path)}
                alt={cover.alt ?? product.name}
                fill
                priority
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">No image</span>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.slice(1).map((img) => (
                <div key={img.id} className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <Image src={getImageUrl(img.path)} alt={img.alt ?? product.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {product.tags.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1">
              {product.tags.map((tag) => (
                <span key={tag} className="bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl font-black uppercase leading-tight tracking-tight">{product.name}</h1>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl font-bold">${Number(product.price).toFixed(2)}</span>
            {product.compare_at_price && product.compare_at_price > product.price && (
              <span className="text-base text-zinc-400 line-through dark:text-zinc-500">
                ${Number(product.compare_at_price).toFixed(2)}
              </span>
            )}
          </div>

          {product.sku && (
            <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">SKU: {product.sku}</p>
          )}

          {product.description && (
            <p className="mt-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{product.description}</p>
          )}

          <div className="mt-8">
            {isOutOfStock ? (
              <button disabled className="w-full cursor-not-allowed bg-zinc-100 py-4 text-sm font-bold uppercase tracking-widest text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500">
                Sold Out
              </button>
            ) : (
              <AddToCartButton productId={product.id} />
            )}
          </div>

          {product.track_inventory && product.quantity > 0 && product.quantity <= 10 && (
            <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-red-500">
              Only {product.quantity} left
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
