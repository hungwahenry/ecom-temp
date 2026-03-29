"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { addToCart, getOrCreateCart, removeFromCart, updateCartItemQuantity } from "./service";

const CART_COOKIE = "cart_id";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

async function resolveCartId(): Promise<string> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) return getOrCreateCart(user.id);

  const cookieStore = await cookies();
  const sessionCartId = cookieStore.get(CART_COOKIE)?.value;
  const cartId = await getOrCreateCart(undefined, sessionCartId ?? crypto.randomUUID());

  if (!sessionCartId) {
    cookieStore.set(CART_COOKIE, cartId, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE,
      path: "/",
    });
  }

  return cartId;
}

export async function addToCartAction(
  productId: string,
  quantity = 1,
): Promise<{ success: boolean; error?: string }> {
  const cartId = await resolveCartId();
  const result = await addToCart(cartId, productId, quantity);
  if (result.success) revalidatePath("/cart");
  return result;
}

export async function updateCartItemAction(
  cartItemId: string,
  quantity: number,
): Promise<{ success: boolean; error?: string }> {
  const result = await updateCartItemQuantity(cartItemId, quantity);
  if (result.success) revalidatePath("/cart");
  return result;
}

export async function removeFromCartAction(
  cartItemId: string,
): Promise<{ success: boolean; error?: string }> {
  const result = await removeFromCart(cartItemId);
  if (result.success) revalidatePath("/cart");
  return result;
}
