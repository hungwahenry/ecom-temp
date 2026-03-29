import { Separator } from "@/components/ui/separator";
import type { Cart } from "@/features/store/cart/types";

interface Props {
  cart:        Cart;
  amountCents: number;
}

export function OrderSummary({ cart, amountCents }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {cart.items.map((item) => (
        <div key={item.id} className="flex items-center justify-between gap-4 text-sm">
          <div className="flex flex-col">
            <span className="font-medium">{item.product.name}</span>
            <span className="text-muted-foreground">Qty {item.quantity}</span>
          </div>
          <span>${(Number(item.product.price) * item.quantity).toFixed(2)}</span>
        </div>
      ))}
      <Separator />
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span>${(amountCents / 100).toFixed(2)}</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Shipping</span>
        <span className="text-muted-foreground">Free</span>
      </div>
      <Separator />
      <div className="flex items-center justify-between font-bold">
        <span>Total</span>
        <span>${(amountCents / 100).toFixed(2)}</span>
      </div>
    </div>
  );
}
