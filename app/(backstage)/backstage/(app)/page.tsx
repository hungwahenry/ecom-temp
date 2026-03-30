import Link from "next/link";
import {
  DollarSign, ShoppingCart, Users,
  AlertTriangle, TrendingUp, TrendingDown, Minus,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { getDashboardData } from "@/features/analytics/dashboard-service";
import { RevenueChart } from "@/features/analytics/components/revenue-chart";

const STATUS_COLORS: Record<string, string> = {
  pending:    "bg-yellow-400",
  confirmed:  "bg-blue-400",
  processing: "bg-blue-500",
  shipped:    "bg-indigo-500",
  delivered:  "bg-green-500",
  cancelled:  "bg-red-400",
  refunded:   "bg-gray-400",
};

const STATUS_VARIANT: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  pending:    "secondary",
  confirmed:  "secondary",
  processing: "default",
  shipped:    "default",
  delivered:  "outline",
  cancelled:  "destructive",
  refunded:   "destructive",
};

function MomBadge({ change }: { change: number | null }) {
  if (change === null) return <span className="text-muted-foreground text-xs">No prior data</span>;
  const positive = change >= 0;
  const Icon     = change === 0 ? Minus : positive ? TrendingUp : TrendingDown;
  return (
    <span className={`flex items-center gap-1 text-xs font-medium ${positive ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>
      <Icon className="h-3 w-3" />
      {Math.abs(change).toFixed(1)}% vs last month
    </span>
  );
}

export default async function DashboardPage() {
  const { stats, recentOrders, lowStock, spark } = await getDashboardData();

  return (
    <div className="flex flex-col gap-6">

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Today</CardTitle>
            <DollarSign className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${stats.todayRevenue.toFixed(2)}</p>
            <p className="text-muted-foreground text-xs">Revenue today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">This Month</CardTitle>
            <DollarSign className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${stats.monthRevenue.toFixed(2)}</p>
            <MomBadge change={stats.monthRevenueMom} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Orders</CardTitle>
            <ShoppingCart className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.totalOrders}</p>
            {stats.pendingOrders > 0 ? (
              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                {stats.pendingOrders} pending
              </span>
            ) : (
              <p className="text-muted-foreground text-xs">No pending orders</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Customers</CardTitle>
            <Users className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.totalCustomers}</p>
            <p className="text-muted-foreground text-xs">+{stats.newCustomers} this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue chart + low stock */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Revenue — Last 14 Days</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/backstage/analytics" className="flex items-center gap-1 text-xs">
                Full report <ArrowRight className="h-3 w-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <RevenueChart data={spark} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            {stats.lowStockCount > 0 && <AlertTriangle className="h-4 w-4 text-amber-500" />}
          </CardHeader>
          <CardContent>
            {lowStock.length === 0 ? (
              <div className="flex h-32 items-center justify-center">
                <p className="text-muted-foreground text-sm">All products stocked</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {lowStock.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{p.name}</p>
                      {p.sku && <p className="text-muted-foreground font-mono text-xs">{p.sku}</p>}
                    </div>
                    <Badge variant={p.quantity === 0 ? "destructive" : "secondary"} className="shrink-0 font-mono">
                      {p.quantity} left
                    </Badge>
                  </div>
                ))}
                {stats.lowStockCount > 6 && (
                  <Link href="/backstage/products" className="text-muted-foreground hover:text-foreground text-xs transition-colors">
                    +{stats.lowStockCount - 6} more →
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-medium">Recent Orders</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/backstage/orders" className="flex items-center gap-1 text-xs">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {recentOrders.length === 0 ? (
            <p className="text-muted-foreground px-6 py-8 text-center text-sm">No orders yet.</p>
          ) : (
            <div className="flex flex-col">
              {recentOrders.map((order, i) => (
                <div key={order.id}>
                  {i > 0 && <Separator />}
                  <Link
                    href={`/backstage/orders/${order.id}`}
                    className="hover:bg-muted/50 flex items-center justify-between gap-4 px-6 py-3.5 transition-colors"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${STATUS_COLORS[order.status] ?? "bg-gray-400"}`} />
                      <div className="min-w-0">
                        <p className="font-mono text-sm font-medium">{order.order_number}</p>
                        <p className="text-muted-foreground truncate text-xs">
                          {order.customer_name ?? order.customer_email ?? "Guest"}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Badge variant={STATUS_VARIANT[order.status] ?? "secondary"} className="hidden sm:flex">
                        {order.status}
                      </Badge>
                      <span className="text-sm font-semibold">${order.total.toFixed(2)}</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  );
}
