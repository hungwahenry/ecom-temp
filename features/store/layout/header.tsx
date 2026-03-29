import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getCartItemCount, getOrCreateCart } from "@/features/store/cart/service";
import { getSettings } from "@/features/settings/service";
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
  const [cartCount, settingsResult] = await Promise.all([
    getCartCount(),
    getSettings(["store_name", "brand_logo_path"]),
  ]);

  const storeName = settingsResult.success
    ? (settingsResult.data.store_name ?? "My Store")
    : "My Store";
  const logoPath = settingsResult.success
    ? (settingsResult.data.brand_logo_path ?? null)
    : null;

  return (
    <StoreHeaderClient
      cartCount={cartCount}
      storeName={storeName}
      logoPath={logoPath}
    />
  );
}
