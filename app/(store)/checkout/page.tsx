import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCartForRequest } from "@/features/store/cart/service";
import { createPaymentIntent } from "@/features/store/checkout/service";
import { getAddresses } from "@/features/store/customer/addresses/service";
import { getSettings } from "@/features/settings/service";
import { CheckoutForm } from "@/features/store/checkout/components/checkout-form";
import { InstagramOrder } from "@/features/store/checkout/components/instagram-order";

export default async function CheckoutPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/account/login?redirect=/checkout");

  const cart = await getCartForRequest();
  if (!cart || cart.items.length === 0) redirect("/cart");

  const [intentResult, addresses] = await Promise.all([
    createPaymentIntent(cart),
    getAddresses(user.id),
  ]);

  if (!intentResult.success) {
    const settingsResult = await getSettings(["social_instagram", "store_name"]);
    const s = settingsResult.success ? settingsResult.data : {};
    const instagramUrl = s.social_instagram ?? null;
    const storeName    = s.store_name       ?? "Us";

    if (!instagramUrl) {
      return (
        <div className="mx-auto max-w-xl px-6 py-32 text-center">
          <p className="text-lg font-black uppercase tracking-tight">Online checkout unavailable</p>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            We&apos;re not accepting online orders right now. Please check back soon or contact us directly.
          </p>
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-7xl px-6 py-12">
        <InstagramOrder
          cart={cart}
          instagramUrl={instagramUrl}
          storeName={storeName}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-10 text-3xl font-black uppercase tracking-tight">Checkout</h1>
      <CheckoutForm
        clientSecret={intentResult.clientSecret}
        publishableKey={intentResult.publishableKey}
        amountCents={intentResult.amountCents}
        cart={cart}
        savedAddresses={addresses}
      />
    </div>
  );
}
