import { getPaymentSettings } from "@/features/settings/service";
import { PaymentSettingsForm } from "@/features/settings/components/payment-settings-form";

export default async function PaymentsSettingsPage() {
  const result = await getPaymentSettings();
  const settings = result.success
    ? result.data
    : {
        stripe_enabled:         false,
        stripe_mode:            "test" as const,
        stripe_publishable_key: null,
        stripe_secret_key:      null,
        stripe_webhook_secret:  null,
      };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold">Payments</h2>
        <p className="text-muted-foreground text-sm">
          Configure how your store accepts payments from customers.
        </p>
      </div>
      <div className="rounded-lg border p-6">
        <PaymentSettingsForm settings={settings} />
      </div>
    </div>
  );
}
