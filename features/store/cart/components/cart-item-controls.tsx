"use client";

import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { updateCartItemAction, removeFromCartAction } from "../actions";

type Props = { itemId: string; quantity: number; price: number };

export function CartItemControls({ itemId, quantity, price }: Props) {
  const [qty, setQty] = useState(quantity);
  const [pending, setPending] = useState(false);

  async function update(newQty: number) {
    setPending(true);
    if (newQty <= 0) {
      const result = await removeFromCartAction(itemId);
      if (!result.success) toast.error("Failed to remove item");
    } else {
      setQty(newQty);
      const result = await updateCartItemAction(itemId, newQty);
      if (!result.success) {
        setQty(qty);
        toast.error("Failed to update quantity");
      }
    }
    setPending(false);
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-0 border border-zinc-200 dark:border-zinc-700">
        <button
          onClick={() => update(qty - 1)}
          disabled={pending}
          className="flex h-8 w-8 items-center justify-center text-zinc-500 transition-colors hover:bg-zinc-50 disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          {qty === 1 ? <Trash2 className="h-3.5 w-3.5 text-red-400" /> : <Minus className="h-3.5 w-3.5" />}
        </button>
        <span className="w-8 text-center text-sm font-medium">{qty}</span>
        <button
          onClick={() => update(qty + 1)}
          disabled={pending}
          className="flex h-8 w-8 items-center justify-center text-zinc-500 transition-colors hover:bg-zinc-50 disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
      <span className="text-xs text-zinc-400 dark:text-zinc-500">${price.toFixed(2)} each</span>
    </div>
  );
}
