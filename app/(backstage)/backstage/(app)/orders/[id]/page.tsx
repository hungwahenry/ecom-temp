import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getOrderById } from "@/features/orders/service";
import { getSettings } from "@/features/settings/service";
import { formatInTimezone } from "@/lib/format";
import { OrderStatusUpdater } from "@/features/orders/components/order-status-updater";
import { PaymentStatusBadge } from "@/features/orders/components/order-badges";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [result, tzResult] = await Promise.all([
    getOrderById(id),
    getSettings(["store_timezone"]),
  ]);

  if (!result.success) notFound();
  const o  = result.data;
  const tz = tzResult.success ? (tzResult.data.store_timezone ?? "UTC") : "UTC";

  const customerName = [o.customer?.first_name, o.customer?.last_name].filter(Boolean).join(" ") || "—";

  return (
    <div className="flex flex-col gap-6">
      {/* Back + header */}
      <div className="flex flex-col gap-1">
        <Link
          href="/backstage/orders"
          className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Orders
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h1 className="font-mono text-xl font-semibold">{o.order_number}</h1>
            <PaymentStatusBadge status={o.payment_status} />
          </div>
          <OrderStatusUpdater orderId={o.id} current={o.status} />
        </div>
        <p className="text-muted-foreground text-sm">
          Placed {formatInTimezone(o.created_at, tz)}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: items + totals */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Items */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">
                Items <span className="text-muted-foreground font-normal">({o.items.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col">
                {o.items.map((item, i) => (
                  <div key={item.id}>
                    {i > 0 && <Separator />}
                    <div className="flex items-center justify-between gap-4 py-3 text-sm">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium">{item.product_name}</span>
                        {item.product_sku && (
                          <span className="text-muted-foreground font-mono text-xs">SKU: {item.product_sku}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-6 text-right">
                        <span className="text-muted-foreground">
                          ${Number(item.price).toFixed(2)} × {item.quantity}
                        </span>
                        <span className="w-20 font-medium">${Number(item.subtotal).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-2" />

              <div className="flex flex-col gap-2 pt-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${Number(o.subtotal).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>${Number(o.shipping_total).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${Number(o.tax_total).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>${Number(o.total).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          {o.notes && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{o.notes}</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: customer + shipping */}
        <div className="flex flex-col gap-6">
          {/* Customer */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Customer</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-1 text-sm">
              {o.customer ? (
                <>
                  <Link
                    href={`/backstage/customers/${o.customer.id}`}
                    className="font-medium hover:underline"
                  >
                    {customerName}
                  </Link>
                  <span className="text-muted-foreground">{o.customer.email}</span>
                  {o.customer.phone && (
                    <span className="text-muted-foreground">{o.customer.phone}</span>
                  )}
                </>
              ) : (
                <span className="text-muted-foreground">Guest / deleted account</span>
              )}
            </CardContent>
          </Card>

          {/* Shipping address */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Shipping Address</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-0.5 text-sm">
              <span className="font-medium">
                {o.shipping_first_name} {o.shipping_last_name}
              </span>
              <span className="text-muted-foreground">{o.shipping_address1}</span>
              {o.shipping_address2 && (
                <span className="text-muted-foreground">{o.shipping_address2}</span>
              )}
              <span className="text-muted-foreground">
                {[o.shipping_city, o.shipping_state, o.shipping_postal_code].filter(Boolean).join(", ")}
              </span>
              <span className="text-muted-foreground">{o.shipping_country}</span>
              {o.shipping_phone && (
                <span className="mt-1 text-muted-foreground">{o.shipping_phone}</span>
              )}
            </CardContent>
          </Card>

          {/* Payment */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Payment</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <PaymentStatusBadge status={o.payment_status} />
              </div>
              {o.stripe_payment_intent_id && (
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Intent</span>
                  <span className="font-mono text-xs truncate">{o.stripe_payment_intent_id}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
