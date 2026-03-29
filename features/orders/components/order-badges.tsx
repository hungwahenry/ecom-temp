import { Badge } from "@/components/ui/badge";
import type { OrderStatus, PaymentStatus } from "../types";

const orderVariant: Record<OrderStatus, "default" | "secondary" | "outline" | "destructive"> = {
  pending:    "secondary",
  confirmed:  "secondary",
  processing: "default",
  shipped:    "default",
  delivered:  "outline",
  cancelled:  "destructive",
  refunded:   "destructive",
};

const paymentVariant: Record<PaymentStatus, "default" | "secondary" | "outline" | "destructive"> = {
  pending:  "secondary",
  paid:     "default",
  failed:   "destructive",
  refunded: "outline",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge variant={orderVariant[status] ?? "secondary"}>{status}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <Badge variant={paymentVariant[status] ?? "secondary"}>{status}</Badge>;
}
