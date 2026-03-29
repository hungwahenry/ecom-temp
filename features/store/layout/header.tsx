import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getCartItemCount, getOrCreateCart } from "@/features/store/cart/service";
import { StoreHeaderClient } from "./header-client";

async function getCartCount(): Promise<number> {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const cookieStore = await cookies();
    const sessionCartId = cookieStore.get("cart_id")?.value;

    if (!user && !sessionCartId) return 0;

    const cartId = user
      ? await getOrCreateCart(user.id)
      : await getOrCreateCart(undefined, sessionCartId);

    return getCartItemCount(cartId);
  } catch {
    return 0;
  }
}

export async function StoreHeader() {
  const cartCount = await getCartCount();
  return <StoreHeaderClient cartCount={cartCount} />;
}
