"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import type { Cart } from "@/features/store/cart/types";

type Props = {
  cart: Cart;
  instagramUrl: string;
  storeName: string;
};

export function InstagramOrder({ cart, instagramUrl, storeName }: Props) {
  const [copied, setCopied] = useState(false);

  const subtotal = cart.items.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0,
  );

  const lines = [
    `Hi ${storeName}! I'd like to place an order:`,
    "",
    ...cart.items.map(
      (item) =>
        `• ${item.product.name} × ${item.quantity} — $${(Number(item.product.price) * item.quantity).toFixed(2)}`,
    ),
    "",
    `Total: $${subtotal.toFixed(2)}`,
  ];

  const message = lines.join("\n");

  function copyMessage() {
    navigator.clipboard.writeText(message).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-8">
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
          Order via
        </p>
        <h1 className="text-3xl font-black uppercase tracking-tight">Instagram</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          Online checkout isn&apos;t available right now. Copy your order details below and send them to us on Instagram — we&apos;ll confirm your order and arrange payment directly.
        </p>
      </div>

      {/* Order summary */}
      <div className="mb-4 rounded-lg border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {message}
        </pre>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <button
          onClick={copyMessage}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy order message
            </>
          )}
        </button>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-90"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
          Send on Instagram
        </a>
      </div>
    </div>
  );
}
