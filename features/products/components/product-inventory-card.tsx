"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import type { Product } from "../types";

type Props = { product?: Product };

export function ProductInventoryCard({ product }: Props) {
  const [trackInventory, setTrackInventory] = useState(product?.track_inventory ?? true);
  const [allowOverselling, setAllowOverselling] = useState(product?.allow_overselling ?? false);

  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-4 text-sm font-medium">Inventory</h2>
      <div className="flex flex-col gap-4">
        <input type="hidden" name="track_inventory" value={String(trackInventory)} />
        <input type="hidden" name="allow_overselling" value={String(allowOverselling)} />

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="sku">SKU</Label>
            <Input
              id="sku" name="sku"
              defaultValue={product?.sku ?? ""}
              placeholder="e.g. TSHIRT-WHT-S"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity" name="quantity" type="number"
              min={0} step={1}
              defaultValue={product?.quantity ?? 0}
            />
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Track inventory</p>
            <p className="text-muted-foreground text-xs">Monitor stock levels for this product.</p>
          </div>
          <Switch checked={trackInventory} onCheckedChange={setTrackInventory} />
        </div>

        {trackInventory && (
          <>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="low_stock_threshold">Low stock threshold</Label>
              <Input
                id="low_stock_threshold" name="low_stock_threshold" type="number"
                min={0} step={1}
                defaultValue={product?.low_stock_threshold ?? 5}
              />
              <p className="text-muted-foreground text-xs">Alert when quantity reaches this number.</p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Allow overselling</p>
                <p className="text-muted-foreground text-xs">Continue selling when out of stock.</p>
              </div>
              <Switch checked={allowOverselling} onCheckedChange={setAllowOverselling} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
