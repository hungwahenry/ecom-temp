import { redirect } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import Stripe from "stripe";
import { createClient } from "@/lib/supabase/server";
import { getPaymentSettings } from "@/features/settings/service";
import { getCartForRequest } from "@/features/store/cart/service";
import { createOrder } from "@/features/store/checkout/service";
import type { ShippingAddress } from "@/features/store/checkout/types";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ payment_intent?: string }>;
}) {
  const { payment_intent: paymentIntentId } = await searchParams;
  if (!paymentIntentId) redirect("/cart");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/account/login");

  // Verify payment with Stripe
  const settingsResult = await getPaymentSettings();
  const secretKey = settingsResult.success ? settingsResult.data.stripe_secret_key : null;
  if (!secretKey) redirect("/cart");

  const stripe = new Stripe(secretKey);
  const intent = await stripe.paymentIntents.retrieve(paymentIntentId);

  if (intent.status !== "succeeded") {
    return (
      <div className="mx-auto max-w-lg px-4 py-32 text-center">
        <p className="text-destructive text-sm">
          Payment was not completed.{" "}
          <Link href="/checkout" className="underline">Try again</Link>
        </p>
      </div>
    );
  }

  // Read shipping from the PaymentIntent — set via confirmParams.shipping, never in the URL.
  const s = intent.shipping;
  const fullName = s?.name ?? "";
  const spaceIdx = fullName.indexOf(" ");
  const shipping: ShippingAddress = {
    first_name:  spaceIdx > -1 ? fullName.slice(0, spaceIdx) : fullName,
    last_name:   spaceIdx > -1 ? fullName.slice(spaceIdx + 1) : "",
    address1:    s?.address?.line1       ?? "",
    address2:    s?.address?.line2       ?? "",
    city:        s?.address?.city        ?? "",
    state:       s?.address?.state       ?? "",
    postal_code: s?.address?.postal_code ?? "",
    country:     s?.address?.country     ?? "US",
    phone:       s?.phone                ?? "",
  };

  // Cart may already be cleared if this page is visited twice (idempotency handles it).
  const cart = await getCartForRequest();
  const cartForOrder = cart ?? {
    id: intent.metadata?.cart_id ?? "",
    user_id: user.id,
    session_id: null,
    items: [],
    created_at: "",
    updated_at: "",
  };

  const result = await createOrder(user.id, paymentIntentId, shipping, cartForOrder as any);

  if (!result.success) {
    return (
      <div className="mx-auto max-w-lg px-4 py-32 text-center">
        <p className="text-destructive text-sm">Order confirmation failed: {result.error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-32 text-center">
      <CheckCircle className="mx-auto mb-6 h-16 w-16 text-green-500" />
      <h1 className="mb-2 text-3xl font-black uppercase tracking-tight">Order Confirmed</h1>
      <p className="mb-1 text-zinc-500 dark:text-zinc-400">Thank you for your order!</p>
      <p className="mb-8 font-mono text-sm font-bold">{result.orderNumber}</p>

      <div className="flex flex-col items-center gap-3">
        <Link
          href={`/account/orders/${result.orderId}`}
          className="bg-black px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          View Order
        </Link>
        <Link
          href="/products"
          className="text-sm text-zinc-400 hover:text-black dark:text-zinc-500 dark:hover:text-white"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
