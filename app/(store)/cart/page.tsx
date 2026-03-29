import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getCartWithItems, getOrCreateCart } from "@/features/store/cart/service";
import { getImageUrl } from "@/features/products/utils";
import { CartItemControls } from "@/features/store/cart/components/cart-item-controls";

async function getCart() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const cookieStore = await cookies();
    const sessionCartId = cookieStore.get("cart_id")?.value;

    if (!user && !sessionCartId) return null;

    const cartId = user
      ? await getOrCreateCart(user.id)
      : await getOrCreateCart(undefined, sessionCartId);

    return getCartWithItems(cartId);
  } catch {
    return null;
  }
}

export default async function CartPage() {
  const cart = await getCart();
  const items = cart?.items ?? [];

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-32 text-center">
        <ShoppingBag className="mb-4 h-12 w-12 text-zinc-300 dark:text-zinc-600" />
        <h1 className="mb-2 text-2xl font-black uppercase tracking-tight">Your Cart is Empty</h1>
        <p className="mb-8 text-zinc-500 dark:text-zinc-400">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/products" className="bg-black px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
          Shop Now
        </Link>
      </div>
    );
  }

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="mb-10 text-3xl font-black uppercase tracking-tight">Your Cart</h1>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="flex flex-col divide-y divide-zinc-100 dark:divide-zinc-800">
            {items.map((item) => {
              const cover = item.product.images.find((i) => i.position === 0) ?? item.product.images[0];
              return (
                <div key={item.id} className="flex gap-4 py-6">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                    {cover ? (
                      <Image
                        src={getImageUrl(cover.path)}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link href={`/products/${item.product.slug}`} className="font-semibold hover:underline">
                          {item.product.name}
                        </Link>
                        {item.product.sku && (
                          <p className="text-xs text-zinc-400 dark:text-zinc-500">SKU: {item.product.sku}</p>
                        )}
                      </div>
                      <span className="shrink-0 font-semibold">
                        ${(Number(item.product.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <CartItemControls itemId={item.id} quantity={item.quantity} price={Number(item.product.price)} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="h-fit border border-zinc-200 p-6 dark:border-zinc-800">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-widest">Order Summary</h2>

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Shipping</span>
              <span className="text-zinc-400 dark:text-zinc-500">Calculated at checkout</span>
            </div>
          </div>

          <div className="my-6 border-t border-zinc-200 dark:border-zinc-800" />

          <div className="mb-6 flex justify-between text-base font-bold">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="flex w-full items-center justify-center gap-2 bg-black py-4 text-sm font-bold uppercase tracking-widest text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            Checkout <ArrowRight className="h-4 w-4" />
          </Link>

          <Link href="/products" className="mt-3 flex w-full items-center justify-center py-2 text-xs text-zinc-400 hover:text-black dark:text-zinc-500 dark:hover:text-white">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
