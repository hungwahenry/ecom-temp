import { createAdminClient } from "@/lib/supabase/admin";

export type RevenueStats = {
  total:      number;
  thisMonth:  number;
  lastMonth:  number;
  momChange:  number | null; // % change, null if last month was 0
};

export type OrderStats = {
  total:     number;
  thisMonth: number;
  byStatus:  Record<string, number>;
};

export type CustomerStats = {
  total:     number;
  thisMonth: number;
};

export type RevenueDayPoint = {
  date:    string; // "MMM D"
  revenue: number;
};

export type TopProduct = {
  name:     string;
  revenue:  number;
  units:    number;
};

export async function getAnalyticsData(): Promise<{
  revenue:   RevenueStats;
  orders:    OrderStats;
  customers: CustomerStats;
  series:    RevenueDayPoint[];
  topProducts: TopProduct[];
}> {
  const supabase = createAdminClient();

  const now        = new Date();
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString();
  const thirtyDaysAgo  = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const [ordersRes, itemsRes, customersRes] = await Promise.all([
    supabase
      .from("orders")
      .select("id, status, payment_status, total, created_at"),
    supabase
      .from("order_items")
      .select("product_name, subtotal, quantity"),
    supabase
      .from("profiles")
      .select("id, created_at")
      .eq("role", "customer"),
  ]);

  const orders    = ordersRes.data    ?? [];
  const items     = itemsRes.data     ?? [];
  const customers = customersRes.data ?? [];

  // ── Revenue stats ──────────────────────────────────────────
  const paidOrders = orders.filter((o) => o.payment_status === "paid");

  const totalRevenue     = paidOrders.reduce((s, o) => s + Number(o.total), 0);
  const thisMonthRevenue = paidOrders
    .filter((o) => o.created_at >= thisMonthStart)
    .reduce((s, o) => s + Number(o.total), 0);
  const lastMonthRevenue = paidOrders
    .filter((o) => o.created_at >= lastMonthStart && o.created_at < thisMonthStart)
    .reduce((s, o) => s + Number(o.total), 0);

  const momChange = lastMonthRevenue === 0
    ? null
    : ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100;

  // ── Order stats ────────────────────────────────────────────
  const byStatus = orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.status] = (acc[o.status] ?? 0) + 1;
    return acc;
  }, {});

  const thisMonthOrders = orders.filter((o) => o.created_at >= thisMonthStart).length;

  // ── Customer stats ─────────────────────────────────────────
  const thisMonthCustomers = customers.filter((c) => c.created_at >= thisMonthStart).length;

  // ── Revenue series (last 30 days) ──────────────────────────
  const recentPaid = paidOrders.filter((o) => o.created_at >= thirtyDaysAgo);

  const revenueByDay = recentPaid.reduce<Record<string, number>>((acc, o) => {
    const day = o.created_at.slice(0, 10);
    acc[day] = (acc[day] ?? 0) + Number(o.total);
    return acc;
  }, {});

  // Fill all 30 days (including zeros)
  const series: RevenueDayPoint[] = [];
  for (let i = 29; i >= 0; i--) {
    const d   = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    series.push({
      date:    d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      revenue: revenueByDay[key] ?? 0,
    });
  }

  // ── Top products ───────────────────────────────────────────
  const productMap = items.reduce<Record<string, { revenue: number; units: number }>>((acc, i) => {
    if (!acc[i.product_name]) acc[i.product_name] = { revenue: 0, units: 0 };
    acc[i.product_name].revenue += Number(i.subtotal);
    acc[i.product_name].units   += i.quantity;
    return acc;
  }, {});

  const topProducts: TopProduct[] = Object.entries(productMap)
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return {
    revenue:   { total: totalRevenue, thisMonth: thisMonthRevenue, lastMonth: lastMonthRevenue, momChange },
    orders:    { total: orders.length, thisMonth: thisMonthOrders, byStatus },
    customers: { total: customers.length, thisMonth: thisMonthCustomers },
    series,
    topProducts,
  };
}
