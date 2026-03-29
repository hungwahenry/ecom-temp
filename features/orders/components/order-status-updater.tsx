"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { updateOrderStatusAction } from "../actions";
import type { OrderStatus } from "../types";

const ORDER_STATUSES: OrderStatus[] = [
  "pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded",
];

interface Props {
  orderId: string;
  current: OrderStatus;
}

export function OrderStatusUpdater({ orderId, current }: Props) {
  const [pending, startTransition] = useTransition();

  function handleChange(value: string) {
    startTransition(async () => {
      const result = await updateOrderStatusAction(orderId, value as OrderStatus);
      if (result.success) {
        toast.success("Order status updated.");
      } else {
        toast.error(result.error ?? "Failed to update status.");
      }
    });
  }

  return (
    <div className="flex items-center gap-2">
      <Select defaultValue={current} onValueChange={handleChange} disabled={pending}>
        <SelectTrigger className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ORDER_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {pending && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
    </div>
  );
}
