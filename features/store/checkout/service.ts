import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { getPaymentSettings, getShippingSettings } from "@/features/settings/service";
import type { Cart } from "@/features/store/cart/types";
import type { ShippingAddress } from "./types";

function getStripe(secretKey: string) {
  return new Stripe(secretKey);
}

/** Consistent cents conversion: round the line total, not per-unit, to avoid accumulation errors. */
function toCents(price: number, quantity: number): number {
  return Math.round(price * quantity * 100);
}

export async function createPaymentIntent(
  cart: Cart,
): Promise<{ success: true; clientSecret: string; publishableKey: string; amountCents: number } | { success: false; error: string }> {
  const settingsResult = await getPaymentSettings();
  if (!settingsResult.success) return { success: false, error: settingsResult.error };

  const { stripe_enabled, stripe_secret_key, stripe_publishable_key } = settingsResult.data;

  if (!stripe_enabled)         return { success: false, error: "Payments are not enabled." };
  if (!stripe_secret_key)      return { success: false, error: "Stripe is not configured." };
  if (!stripe_publishable_key) return { success: false, error: "Stripe is not configured." };

  // Inventory check — catch out-of-stock items before charging the customer.
  const outOfStock = cart.items.filter((item) => {
    const product = item.product;
    if (!product.track_inventory) return false;
    if (product.allow_overselling) return false;
    return product.quantity < item.quantity;
  });

  if (outOfStock.length > 0) {
    const names = outOfStock.map((i) => i.product.name).join(", ");
    return { success: false, error: `The following items are out of stock: ${names}. Please update your cart.` };
  }

  // Fetch shipping settings to compute shipping + tax
  const shippingResult = await getShippingSettings();
  const shippingCfg = shippingResult.success ? shippingResult.data : { shipping_flat_rate: 0, shipping_free_threshold: null, tax_rate: 0 };

  const subtotalCents = cart.items.reduce(
    (sum, item) => sum + toCents(Number(item.product.price), item.quantity),
    0,
  );
  if (subtotalCents === 0) return { success: false, error: "Your cart is empty." };

  const subtotalDollars = subtotalCents / 100;
  const freeThreshold   = shippingCfg.shipping_free_threshold;
  const shippingDollars = freeThreshold !== null && subtotalDollars >= freeThreshold
    ? 0
    : shippingCfg.shipping_flat_rate;
  const taxDollars      = Math.round(subtotalDollars * (shippingCfg.tax_rate / 100) * 100) / 100;
  const totalDollars    = subtotalDollars + shippingDollars + taxDollars;
  const amountCents     = Math.round(totalDollars * 100);

  if (amountCents === 0) return { success: false, error: "Your cart is empty." };

  const stripe = getStripe(stripe_secret_key);
  const intent = await stripe.paymentIntents.create({
    amount:   amountCents,
    currency: "usd",
    automatic_payment_methods: { enabled: true },
    metadata: { cart_id: cart.id },
  });

  if (!intent.client_secret) return { success: false, error: "Failed to initiate payment." };

  return {
    success:        true,
    clientSecret:   intent.client_secret,
    publishableKey: stripe_publishable_key,
    amountCents,
  };
}

function generateOrderNumber(): string {
  // crypto.randomUUID gives 122 bits of randomness — collision-safe even at scale.
  return "ORD-" + crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
}

export async function createOrder(
  userId: string,
  paymentIntentId: string,
  shipping: ShippingAddress,
  cart: Cart,
): Promise<{ success: true; orderId: string; orderNumber: string } | { success: false; error: string }> {
  const supabase = createAdminClient();

  // Idempotency: if the order already exists (success page hit twice, or webhook raced), return it.
  const { data: existing } = await supabase
    .from("orders")
    .select("id, order_number")
    .eq("stripe_payment_intent_id", paymentIntentId)
    .single();

  if (existing) return { success: true, orderId: existing.id, orderNumber: existing.order_number };

  // Use the same shipping/tax logic as createPaymentIntent so DB totals match Stripe.
  const shippingResult = await getShippingSettings();
  const shippingCfg = shippingResult.success ? shippingResult.data : { shipping_flat_rate: 0, shipping_free_threshold: null, tax_rate: 0 };

  const subtotalCents   = cart.items.reduce((sum, item) => sum + toCents(Number(item.product.price), item.quantity), 0);
  const subtotal        = subtotalCents / 100;
  const freeThreshold   = shippingCfg.shipping_free_threshold;
  const shippingTotal   = freeThreshold !== null && subtotal >= freeThreshold ? 0 : shippingCfg.shipping_flat_rate;
  const taxTotal        = Math.round(subtotal * (shippingCfg.tax_rate / 100) * 100) / 100;
  const total           = subtotal + shippingTotal + taxTotal;

  const orderNumber = generateOrderNumber();

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      order_number:             orderNumber,
      user_id:                  userId,
      status:                   "confirmed",
      payment_status:           "paid",
      stripe_payment_intent_id: paymentIntentId,
      shipping_first_name:      shipping.first_name,
      shipping_last_name:       shipping.last_name,
      shipping_address1:        shipping.address1,
      shipping_address2:        shipping.address2 || null,
      shipping_city:            shipping.city,
      shipping_state:           shipping.state || null,
      shipping_postal_code:     shipping.postal_code,
      shipping_country:         shipping.country,
      shipping_phone:           shipping.phone || null,
      subtotal,
      shipping_total: shippingTotal,
      tax_total:      taxTotal,
      total,
    })
    .select("id, order_number")
    .single();

  if (orderError || !order) return { success: false, error: orderError?.message ?? "Failed to create order." };

  const items = cart.items.map((item) => ({
    order_id:     order.id,
    product_id:   item.product_id,
    product_name: item.product.name,
    product_sku:  item.product.sku ?? null,
    price:        Number(item.product.price),
    quantity:     item.quantity,
    subtotal:     toCents(Number(item.product.price), item.quantity) / 100,
  }));

  const { error: itemsError } = await supabase.from("order_items").insert(items);
  if (itemsError) return { success: false, error: itemsError.message };

  // Clear the cart now that the order is confirmed.
  await supabase.from("carts").delete().eq("id", cart.id);

  return { success: true, orderId: order.id, orderNumber: order.order_number };
}
