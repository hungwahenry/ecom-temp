import { getShippingSettings } from "@/features/settings/service";
import { ShippingSettingsForm } from "@/features/settings/components/shipping-settings-form";

export default async function ShippingSettingsPage() {
  const result = await getShippingSettings();
  const settings = result.success
    ? result.data
    : { shipping_free_threshold: null, shipping_flat_rate: 0, tax_rate: 0 };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold">Shipping</h2>
        <p className="text-muted-foreground text-sm">Flat rates, free shipping threshold, and tax.</p>
      </div>
      <ShippingSettingsForm settings={settings} />
    </div>
  );
}
