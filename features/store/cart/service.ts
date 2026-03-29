import { createClient } from "@/lib/supabase/server";
import type { Cart } from "./types";

export async function getOrCreateCart(
  userId?: string,
  sessionId?: string,
): Promise<string> {
  const supabase = await createClient();

  if (userId) {
    const { data: existing } = await supabase
      .from("carts")
      .select("id")
      .eq("user_id", userId)
      .single();
    if (existing) return existing.id;

    const { data: created, error: createError } = await supabase
      .from("carts")
      .insert({ user_id: userId })
      .select("id")
      .single();
    if (!created) throw new Error(createError?.message ?? "Failed to create cart");
    return created.id;
  }

  if (sessionId) {
    const { data: existing } = await supabase
      .from("carts")
      .select("id")
      .eq("session_id", sessionId)
      .single();
    if (existing) return existing.id;
  }

  const { data: created, error: createError } = await supabase
    .from("carts")
    .insert({ session_id: sessionId ?? crypto.randomUUID() })
    .select("id, session_id")
    .single();
  if (!created) throw new Error(createError?.message ?? "Failed to create cart");
  return created.id;
}

export async function getCartWithItems(cartId: string): Promise<Cart | null> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("carts")
    .select(`
      *,
      items: cart_items (
        *,
        product: products (
          id, name, slug, price, compare_at_price, sku, quantity,
          track_inventory, allow_overselling, collection_id, tags,
          images: product_images (id, path, alt, position)
        )
      )
    `)
    .eq("id", cartId)
    .single();

  return data as Cart | null;
}

export async function getCartItemCount(cartId: string): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("cart_items")
    .select("*", { count: "exact", head: true })
    .eq("cart_id", cartId);
  return count ?? 0;
}

export async function addToCart(
  cartId: string,
  productId: string,
  quantity = 1,
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  const { data: existing } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("cart_id", cartId)
    .eq("product_id", productId)
    .single();

  if (existing) {
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id);
    if (error) return { success: false, error: error.message };
  } else {
    const { error } = await supabase
      .from("cart_items")
      .insert({ cart_id: cartId, product_id: productId, quantity });
    if (error) return { success: false, error: error.message };
  }

  return { success: true };
}

export async function updateCartItemQuantity(
  cartItemId: string,
  quantity: number,
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  if (quantity <= 0) {
    const { error } = await supabase.from("cart_items").delete().eq("id", cartItemId);
    if (error) return { success: false, error: error.message };
  } else {
    const { error } = await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("id", cartItemId);
    if (error) return { success: false, error: error.message };
  }

  return { success: true };
}

export async function removeFromCart(cartItemId: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();
  const { error } = await supabase.from("cart_items").delete().eq("id", cartItemId);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function mergeCart(sessionId: string, userId: string): Promise<void> {
  const supabase = await createClient();

  const { data: anonCart } = await supabase
    .from("carts")
    .select("id, items: cart_items (product_id, quantity)")
    .eq("session_id", sessionId)
    .single();

  if (!anonCart) return;

  const userCartId = await getOrCreateCart(userId);

  for (const item of (anonCart.items as any[]) ?? []) {
    await addToCart(userCartId, item.product_id, item.quantity);
  }

  await supabase.from("carts").delete().eq("id", anonCart.id);
}
