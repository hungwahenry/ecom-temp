import {
  TrendingUp, TrendingDown, Minus,
  ShoppingCart, Users, DollarSign, Package,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { getAnalyticsData } from "@/features/analytics/service";
import { RevenueChart } from "@/features/analytics/components/revenue-chart";
import { TopProductsChart } from "@/features/analytics/components/top-products-chart";

const ORDER_STATUS_COLORS: Record<string, string> = {
  pending:    "bg-yellow-400",
  confirmed:  "bg-blue-400",
  processing: "bg-blue-500",
  shipped:    "bg-indigo-500",
  delivered:  "bg-green-500",
  cancelled:  "bg-red-400",
  refunded:   "bg-gray-400",
};

function MomBadge({ change }: { change: number | null }) {
  if (change === null) return null;
  const positive = change >= 0;
  const Icon = change === 0 ? Minus : positive ? TrendingUp : TrendingDown;
  return (
    <span className={`flex items-center gap-1 text-xs font-medium ${positive ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>
      <Icon className="h-3 w-3" />
      {Math.abs(change).toFixed(1)}% vs last month
    </span>
  );
}

export default async function AnalyticsPage() {
  const data = await getAnalyticsData();
  const { revenue, orders, customers, series, topProducts } = data;

  const totalOrderStatuses = Object.values(orders.byStatus).reduce((a, b) => a + b, 0);

  return (
    <div className="flex flex-col gap-6">

      {/* ── Stat cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Total Revenue</CardTitle>
            <DollarSign className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${revenue.total.toFixed(2)}</p>
            <MomBadge change={revenue.momChange} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">This Month</CardTitle>
            <DollarSign className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${revenue.thisMonth.toFixed(2)}</p>
            <p className="text-muted-foreground text-xs">vs ${revenue.lastMonth.toFixed(2)} last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Orders</CardTitle>
            <ShoppingCart className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{orders.total}</p>
            <p className="text-muted-foreground text-xs">+{orders.thisMonth} this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Customers</CardTitle>
            <Users className="text-muted-foreground h-4 w-4" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{customers.total}</p>
            <p className="text-muted-foreground text-xs">+{customers.thisMonth} this month</p>
          </CardContent>
        </Card>
      </div>

      {/* ── Revenue chart ───────────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Revenue — Last 30 Days</CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={series} />
        </CardContent>
      </Card>

      {/* ── Bottom row ─────────────────────────────────────── */}
      <div className="grid gap-6 lg:grid-cols-2">

        {/* Order status breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Orders by Status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {totalOrderStatuses === 0 ? (
              <p className="text-muted-foreground text-sm">No orders yet.</p>
            ) : (
              Object.entries(orders.byStatus)
                .sort((a, b) => b[1] - a[1])
                .map(([status, count]) => {
                  const pct = Math.round((count / totalOrderStatuses) * 100);
                  return (
                    <div key={status} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${ORDER_STATUS_COLORS[status] ?? "bg-gray-400"}`} />
                          <span className="capitalize">{status}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground text-xs">{pct}%</span>
                          <Badge variant="secondary" className="font-mono text-xs">{count}</Badge>
                        </div>
                      </div>
                      <div className="bg-secondary h-1.5 w-full overflow-hidden rounded-full">
                        <div
                          className={`h-full rounded-full ${ORDER_STATUS_COLORS[status] ?? "bg-gray-400"}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
            )}
          </CardContent>
        </Card>

        {/* Top products */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Top Products by Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <TopProductsChart data={topProducts} />
            {topProducts.length > 0 && (
              <>
                <Separator className="my-3" />
                <div className="flex flex-col gap-1.5">
                  {topProducts.map((p, i) => (
                    <div key={p.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground w-4 text-xs">{i + 1}.</span>
                        <span className="truncate max-w-48">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-3 text-right shrink-0">
                        <span className="text-muted-foreground text-xs">{p.units} sold</span>
                        <span className="font-medium">${p.revenue.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
