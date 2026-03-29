import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Product } from "../types";

type Props = { product?: Product };

export function ProductPricingCard({ product }: Props) {
  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-4 text-sm font-medium">Pricing</h2>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="price">Price</Label>
          <Input
            id="price" name="price" type="number"
            min={0} step={0.01}
            defaultValue={product?.price}
            placeholder="0.00"
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="compare_at_price">Compare-at price</Label>
          <Input
            id="compare_at_price" name="compare_at_price" type="number"
            min={0} step={0.01}
            defaultValue={product?.compare_at_price ?? ""}
            placeholder="0.00"
          />
          <p className="text-muted-foreground text-xs">Original price shown as strikethrough.</p>
        </div>
      </div>
    </div>
  );
}
