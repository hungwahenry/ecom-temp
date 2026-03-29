import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { getPaymentSettings, getSettings } from "@/features/settings/service";
import { PaymentSettingsForm } from "@/features/settings/components/payment-settings-form";

export default async function PaymentsSettingsPage() {
  const [result, igResult] = await Promise.all([
    getPaymentSettings(),
    getSettings(["social_instagram"]),
  ]);

  const settings = result.success
    ? result.data
    : {
        stripe_enabled:         false,
        stripe_mode:            "test" as const,
        stripe_publishable_key: null,
        stripe_secret_key:      null,
        stripe_webhook_secret:  null,
      };

  const paymentsDisabled = !settings.stripe_enabled;
  const instagramSet     = !!(igResult.success && igResult.data.social_instagram);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">Payments</h2>
        <p className="text-muted-foreground text-sm">
          Configure how your store accepts payments from customers.
        </p>
      </div>

      {paymentsDisabled && (
        <div className={`flex gap-3 rounded-lg border p-4 ${instagramSet ? "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30" : "border-destructive/30 bg-destructive/5"}`}>
          {instagramSet ? (
            <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
          ) : (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          )}
          <div className="flex flex-col gap-1">
            {instagramSet ? (
              <>
                <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                  Payments disabled — customers will order via Instagram
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-400">
                  While Stripe is off, customers at checkout will see their cart summary and a button to message your Instagram. Enable Stripe above to accept online payments.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-destructive">
                  Payments disabled — no fallback configured
                </p>
                <p className="text-destructive/80 text-xs">
                  Customers cannot complete purchases right now. Either enable Stripe above, or{" "}
                  <Link href="/backstage/settings/social" className="underline underline-offset-2 hover:opacity-80">
                    add your Instagram link
                  </Link>{" "}
                  so customers can order via DM.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <div className="rounded-lg border p-6">
        <PaymentSettingsForm settings={settings} />
      </div>
    </div>
  );
}
