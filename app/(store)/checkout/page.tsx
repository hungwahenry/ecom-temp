import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCartForRequest } from "@/features/store/cart/service";
import { createPaymentIntent } from "@/features/store/checkout/service";
import { getAddresses } from "@/features/store/customer/addresses/service";
import { CheckoutForm } from "@/features/store/checkout/components/checkout-form";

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
    return (
      <div className="mx-auto max-w-xl px-4 py-32 text-center">
        <p className="text-destructive text-sm">{intentResult.error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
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
