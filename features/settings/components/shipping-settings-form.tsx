"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveShippingSettingsAction } from "../actions";
import type { ShippingSettings } from "../types";

export function ShippingSettingsForm({ settings }: { settings: ShippingSettings }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveShippingSettingsAction(fd);
      if (result.success) toast.success("Shipping settings saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="shipping_flat_rate">Flat Shipping Rate (USD)</Label>
        <Input
          id="shipping_flat_rate"
          name="shipping_flat_rate"
          type="number"
          min="0"
          step="0.01"
          defaultValue={settings.shipping_flat_rate}
          placeholder="0.00"
        />
        <p className="text-xs text-muted-foreground">Applied to all orders. Set to 0 for free shipping.</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="shipping_free_threshold">Free Shipping Threshold (USD)</Label>
        <Input
          id="shipping_free_threshold"
          name="shipping_free_threshold"
          type="number"
          min="0"
          step="0.01"
          defaultValue={settings.shipping_free_threshold ?? ""}
          placeholder="Leave blank to disable"
        />
        <p className="text-xs text-muted-foreground">Orders at or above this amount qualify for free shipping. Leave blank to disable.</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="tax_rate">Tax Rate (%)</Label>
        <Input
          id="tax_rate"
          name="tax_rate"
          type="number"
          min="0"
          max="100"
          step="0.01"
          defaultValue={settings.tax_rate}
          placeholder="0"
        />
        <p className="text-xs text-muted-foreground">Percentage applied to order subtotals. Set to 0 if tax is handled externally.</p>
      </div>

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}
