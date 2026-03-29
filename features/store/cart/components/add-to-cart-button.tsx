"use client";

import { useState } from "react";
import { ShoppingBag, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { addToCartAction } from "../actions";

type Props = { productId: string };

export function AddToCartButton({ productId }: Props) {
  const [state, setState] = useState<"idle" | "loading" | "added">("idle");

  async function handleClick() {
    setState("loading");
    const result = await addToCartAction(productId);

    if (!result.success) {
      toast.error(result.error ?? "Could not add to cart");
      setState("idle");
      return;
    }

    setState("added");
    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      onClick={handleClick}
      disabled={state === "loading"}
      className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {state === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
      {state === "added"   && <Check className="h-4 w-4" />}
      {state === "idle"    && <ShoppingBag className="h-4 w-4" />}
      {state === "added" ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}
