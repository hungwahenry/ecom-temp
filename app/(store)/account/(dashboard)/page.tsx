import Link from "next/link";
import { ChevronRight, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getProfile } from "@/features/store/customer/profile/service";
import { getAddresses } from "@/features/store/customer/addresses/service";
import { getRecentOrders, getOrderCount } from "@/features/store/customer/orders/service";

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  pending:    "secondary",
  confirmed:  "secondary",
  processing: "secondary",
  shipped:    "default",
  delivered:  "default",
  cancelled:  "destructive",
  refunded:   "outline",
};

export default async function AccountDashboardPage() {
  const profile = await getProfile();
  if (!profile) return null;

  const [orderCount, recentOrders, addresses] = await Promise.all([
    getOrderCount(profile.id),
    getRecentOrders(profile.id, 3),
    getAddresses(profile.id),
  ]);

  const firstName = profile.first_name ?? profile.email.split("@")[0];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-lg font-bold">Welcome back, {firstName}</h2>
        <p className="text-sm text-muted-foreground">Here&apos;s what&apos;s happening with your account.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Link href="/account/orders">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardHeader><CardTitle className="text-3xl font-black tabular-nums">{orderCount}</CardTitle></CardHeader>
            <CardContent><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{orderCount === 1 ? "Order" : "Orders"}</p></CardContent>
          </Card>
        </Link>

        <Link href="/account/addresses">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardHeader><CardTitle className="text-3xl font-black tabular-nums">{addresses.length}</CardTitle></CardHeader>
            <CardContent><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{addresses.length === 1 ? "Address" : "Addresses"}</p></CardContent>
          </Card>
        </Link>

        <Link href="/account/profile">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardHeader><CardTitle className="text-3xl font-black">→</CardTitle></CardHeader>
            <CardContent><p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Profile</p></CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent orders */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-widest">Recent Orders</h3>
          {orderCount > 3 && (
            <Button variant="ghost" size="sm">
              <Link href="/account/orders" className="flex items-center gap-1">
                View all <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          )}
        </div>

        {recentOrders.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center py-12 text-center">
              <Package className="mb-3 h-10 w-10 text-muted-foreground/40" />
              <p className="text-sm font-medium text-muted-foreground">No orders yet</p>
              <Link href="/products" className="mt-2 text-sm font-semibold underline-offset-2 hover:underline">
                Start shopping
              </Link>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-0">
              {recentOrders.map((order, i) => (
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
                    </div>
                  </Link>
                  {i < recentOrders.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
