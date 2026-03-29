"use client";

import { useState, useMemo, useTransition } from "react";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Address } from "@/features/store/customer/types";
import type { Cart } from "@/features/store/cart/types";
import { ShippingSection, emptyAddress } from "./shipping-section";
import { OrderSummary } from "./order-summary";
import type { SelectedAddress } from "./shipping-section";

// ── Payment form (inside Elements context) ────────────────────

function PaymentForm({
  cart,
  amountCents,
  savedAddresses,
}: {
  cart:           Cart;
  amountCents:    number;
  savedAddresses: Address[];
}) {
  const stripe   = useStripe();
  const elements = useElements();
  const [pending, startTransition] = useTransition();
  const [shipping, setShipping] = useState<SelectedAddress | null>(
    savedAddresses.length > 0
      ? {
          first_name:  savedAddresses[0].first_name,
          last_name:   savedAddresses[0].last_name,
          address1:    savedAddresses[0].address1,
          address2:    savedAddresses[0].address2 ?? "",
          city:        savedAddresses[0].city,
          state:       savedAddresses[0].state ?? "",
          postal_code: savedAddresses[0].postal_code,
          country:     savedAddresses[0].country,
          phone:       savedAddresses[0].phone ?? "",
        }
      : null,
  );

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!stripe || !elements) return;

    const s = shipping ?? emptyAddress;
    if (!s.first_name || !s.address1 || !s.city || !s.postal_code) {
      toast.error("Please complete your shipping address.");
      return;
    }

    startTransition(async () => {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          // Shipping is stored on the PaymentIntent by Stripe — not in the URL.
          return_url: `${window.location.origin}/checkout/success`,
          shipping: {
            name:    `${s.first_name} ${s.last_name}`,
            address: {
              line1:       s.address1,
              line2:       s.address2  || undefined,
              city:        s.city,
              state:       s.state     || undefined,
              postal_code: s.postal_code,
              country:     s.country,
            },
            phone: s.phone || undefined,
          },
        },
      });

      if (error) {
        toast.error(error.message ?? "Payment failed. Please try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-5">
      <div className="flex flex-col gap-8 lg:col-span-3">
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest">Shipping</h2>
          <ShippingSection savedAddresses={savedAddresses} selected={shipping} onSelect={setShipping} />
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest">Payment</h2>
          <PaymentElement />
        </div>

        <Button
          type="submit"
          disabled={pending || !stripe || !elements}
          className="w-full py-5 text-sm font-bold uppercase tracking-widest"
        >
          {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Place Order · ${(amountCents / 100).toFixed(2)}
        </Button>
      </div>

      <div className="h-fit rounded-lg border p-6 lg:col-span-2">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-widest">Order Summary</h2>
        <OrderSummary cart={cart} amountCents={amountCents} />
      </div>
    </form>
  );
}

// ── Public component (Stripe Elements wrapper) ────────────────

interface CheckoutFormProps {
  clientSecret:   string;
  publishableKey: string;
  amountCents:    number;
  cart:           Cart;
  savedAddresses: Address[];
}

export function CheckoutForm({ clientSecret, publishableKey, amountCents, cart, savedAddresses }: CheckoutFormProps) {
  const stripePromise = useMemo(() => loadStripe(publishableKey), [publishableKey]);

  return (
    <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: "stripe" } }}>
      <PaymentForm cart={cart} amountCents={amountCents} savedAddresses={savedAddresses} />
    </Elements>
  );
}
