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
      className="flex w-full items-center justify-center gap-3 rounded-lg bg-black py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:disabled:bg-zinc-700 dark:disabled:text-zinc-400"
    >
      {state === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
      {state === "added"   && <Check className="h-4 w-4" />}
      {state === "idle"    && <ShoppingBag className="h-4 w-4" />}
      {state === "added" ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}
