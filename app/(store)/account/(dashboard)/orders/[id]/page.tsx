import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/features/store/customer/profile/service";
import { getOrder } from "@/features/store/customer/orders/service";

type Props = { params: Promise<{ id: string }> };

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  pending:    "secondary",
  confirmed:  "secondary",
  processing: "secondary",
  shipped:    "default",
  delivered:  "default",
  cancelled:  "destructive",
  refunded:   "outline",
};

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const profile = await getProfile();
  if (!profile) notFound();

  const order = await getOrder(id, profile.id);
  if (!order) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Button variant="ghost" size="sm" className="w-fit -ml-2">
        <Link href="/account/orders" className="flex items-center gap-1">
          <ChevronLeft className="h-4 w-4" /> Orders
        </Link>
      </Button>

      {/* Header */}
      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div>
            <CardTitle className="font-mono text-lg">{order.order_number}</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Placed {new Date(order.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>
          <Badge variant={statusVariant[order.status] ?? "secondary"}>{order.status}</Badge>
        </CardHeader>
      </Card>

      {/* Items */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Items</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="p-0">
          {order.items.map((item, i) => (
            <div key={item.id}>
              <div className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="font-semibold">{item.product_name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.product_sku ? `SKU: ${item.product_sku} · ` : ""}
                    Qty {item.quantity} × ${Number(item.price).toFixed(2)}
                  </p>
                </div>
                <p className="font-bold">${Number(item.subtotal).toFixed(2)}</p>
              </div>
              {i < order.items.length - 1 && <Separator />}
            </div>
          ))}

          <Separator />

          {/* Totals */}
          <div className="flex flex-col gap-2 px-6 py-4 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>${Number(order.subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{Number(order.shipping_total) === 0 ? "Free" : `$${Number(order.shipping_total).toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax</span>
              <span>${Number(order.tax_total).toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>${Number(order.total).toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shipping address */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Shipping Address</CardTitle>
        </CardHeader>
        <CardContent className="text-sm">
          <p className="font-semibold">{order.shipping_first_name} {order.shipping_last_name}</p>
          <p className="text-muted-foreground">{order.shipping_address1}</p>
          {order.shipping_address2 && <p className="text-muted-foreground">{order.shipping_address2}</p>}
          <p className="text-muted-foreground">
            {order.shipping_city}{order.shipping_state ? `, ${order.shipping_state}` : ""} {order.shipping_postal_code}
          </p>
          <p className="text-muted-foreground">{order.shipping_country}</p>
        </CardContent>
      </Card>
    </div>
  );
}
