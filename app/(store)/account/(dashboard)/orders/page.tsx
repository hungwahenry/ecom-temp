import Link from "next/link";
import { Package, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getProfile } from "@/features/store/customer/profile/service";
import { getOrders } from "@/features/store/customer/orders/service";

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  pending:    "secondary",
  confirmed:  "secondary",
  processing: "secondary",
  shipped:    "default",
  delivered:  "default",
  cancelled:  "destructive",
  refunded:   "outline",
};

export default async function OrdersPage() {
  const profile = await getProfile();
  const orders = profile ? await getOrders(profile.id) : [];

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center py-20 text-center">
          <Package className="mb-3 h-10 w-10 text-muted-foreground/40" />
          <p className="font-semibold text-muted-foreground">No orders yet</p>
          <Link href="/products" className="mt-2 text-sm font-semibold underline-offset-2 hover:underline">
            Start Shopping
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-bold uppercase tracking-widest">Order History</h3>
      <Card>
        <CardContent className="p-0">
          {orders.map((order, i) => (
            <div key={order.id}>
              <Link
                href={`/account/orders/${order.id}`}
                className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-muted/50"
              >
                <div>
                  <p className="font-mono text-sm font-semibold">{order.order_number}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={statusVariant[order.status] ?? "secondary"}>{order.status}</Badge>
                  <span className="text-sm font-bold">${Number(order.total).toFixed(2)}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </Link>
              {i < orders.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
