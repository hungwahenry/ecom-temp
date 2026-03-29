import Link from "next/link";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { OrderStatusBadge, PaymentStatusBadge } from "./order-badges";
import type { AdminOrderRow } from "../types";

function customerName(customer: AdminOrderRow["customer"]) {
  if (!customer) return <span className="text-muted-foreground">—</span>;
  const name = [customer.first_name, customer.last_name].filter(Boolean).join(" ");
  return (
    <div className="flex flex-col">
      <span className="font-medium">{name || "—"}</span>
      <span className="text-muted-foreground text-xs">{customer.email}</span>
    </div>
  );
}

export function OrdersTable({ orders }: { orders: AdminOrderRow[] }) {
  if (orders.length === 0) {
    return (
      <div className="text-muted-foreground flex h-48 items-center justify-center rounded-lg border border-dashed text-sm">
        No orders found.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead className="w-32">Status</TableHead>
            <TableHead className="w-28">Payment</TableHead>
            <TableHead className="w-28 text-right">Total</TableHead>
            <TableHead className="w-36 text-right">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} className="cursor-pointer hover:bg-muted/50">
              <TableCell>
                <Link href={`/backstage/orders/${order.id}`} className="block">
                  <span className="font-mono text-sm font-semibold">{order.order_number}</span>
                </Link>
              </TableCell>
              <TableCell>
                <Link href={`/backstage/orders/${order.id}`} className="block">
                  {customerName(order.customer)}
                </Link>
              </TableCell>
              <TableCell>
                <OrderStatusBadge status={order.status} />
              </TableCell>
              <TableCell>
                <PaymentStatusBadge status={order.payment_status} />
              </TableCell>
              <TableCell className="text-right text-sm font-medium">
                ${Number(order.total).toFixed(2)}
              </TableCell>
              <TableCell className="text-right text-sm text-muted-foreground">
                {new Date(order.created_at).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
