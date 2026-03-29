import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPaymentSettings } from "@/features/settings/service";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  const settingsResult = await getPaymentSettings();
  if (!settingsResult.success || !settingsResult.data.stripe_secret_key || !settingsResult.data.stripe_webhook_secret) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  const { stripe_secret_key, stripe_webhook_secret } = settingsResult.data;
  const stripe = new Stripe(stripe_secret_key);

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, stripe_webhook_secret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = createAdminClient();

  if (event.type === "payment_intent.succeeded") {
    const intent = event.data.object as Stripe.PaymentIntent;

    // Mark order as paid if it exists (success page may have created it already)
    await supabase
      .from("orders")
      .update({ payment_status: "paid", status: "confirmed" })
      .eq("stripe_payment_intent_id", intent.id);
  }

  if (event.type === "payment_intent.payment_failed") {
    const intent = event.data.object as Stripe.PaymentIntent;

    await supabase
      .from("orders")
      .update({ payment_status: "failed", status: "cancelled" })
      .eq("stripe_payment_intent_id", intent.id);
  }

  return NextResponse.json({ received: true });
}
