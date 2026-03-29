"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Product } from "../types";

type Props = { product?: Product };

export function ProductShippingCard({ product }: Props) {
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">(product?.weight_unit ?? "kg");
  const [dimensionsUnit, setDimensionsUnit] = useState<"cm" | "in">(product?.dimensions_unit ?? "cm");

  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-4 text-sm font-medium">Shipping</h2>
      <div className="flex flex-col gap-4">
        <input type="hidden" name="weight_unit" value={weightUnit} />
        <input type="hidden" name="dimensions_unit" value={dimensionsUnit} />

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="weight">Weight</Label>
            <Input
              id="weight" name="weight" type="number"
              min={0} step={0.001}
              defaultValue={product?.weight ?? ""}
              placeholder="0.000"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label>Unit</Label>
            <Select value={weightUnit} onValueChange={(v) => setWeightUnit(v as "kg" | "lb")}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="kg">kg</SelectItem>
                <SelectItem value="lb">lb</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <Label>Dimensions unit</Label>
            <Select value={dimensionsUnit} onValueChange={(v) => setDimensionsUnit(v as "cm" | "in")}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="cm">cm</SelectItem>
                <SelectItem value="in">in</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {(["length", "width", "height"] as const).map((dim) => (
            <div key={dim} className="flex flex-col gap-1.5">
              <Label htmlFor={dim} className="capitalize">{dim}</Label>
              <Input
                id={dim} name={dim} type="number"
                min={0} step={0.01}
                defaultValue={(product as any)?.[dim] ?? ""}
                placeholder="0.00"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
