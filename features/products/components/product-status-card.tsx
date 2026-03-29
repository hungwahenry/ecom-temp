"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProductStatus } from "../types";

type Props = { defaultValue?: ProductStatus };

export function ProductStatusCard({ defaultValue = "draft" }: Props) {
  const [status, setStatus] = useState<ProductStatus>(defaultValue);

  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-4 text-sm font-medium">Status</h2>
      <input type="hidden" name="status" value={status} />
      <Select value={status} onValueChange={(v) => setStatus(v as ProductStatus)}>
        <SelectTrigger><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="draft">Draft</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="archived">Archived</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
