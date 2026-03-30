import { createAdminClient } from "@/lib/supabase/admin";

export type DashboardStats = {
  todayRevenue:    number;
  monthRevenue:    number;
  monthRevenueMom: number | null;
  pendingOrders:   number;
  totalOrders:     number;
  totalCustomers:  number;
  newCustomers:    number;
  lowStockCount:   number;
};

export type DashboardOrder = {
  id:             string;
  order_number:   string;
  status:         string;
  payment_status: string;
  total:          number;
  created_at:     string;
  customer_name:  string | null;
  customer_email: string | null;
};

export type LowStockProduct = {
  id:       string;
  name:     string;
  sku:      string | null;
  quantity: number;
  low_stock_threshold: number;
};

export type SparkPoint = { date: string; revenue: number };

export type DashboardData = {
  stats:       DashboardStats;
  recentOrders: DashboardOrder[];
  lowStock:    LowStockProduct[];
  spark:       SparkPoint[]; // last 14 days
};

export async function getDashboardData(): Promise<DashboardData> {
  const supabase = createAdminClient();

  const now             = new Date();
  const todayStart      = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
  const monthStart      = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const lastMonthStart  = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString();
  const fourteenAgo     = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString();

  const [ordersRes, customersRes, productsRes, recentOrdersRes] = await Promise.all([
    supabase.from("orders").select("id, status, payment_status, total, created_at"),
    supabase.from("profiles").select("id, created_at").eq("role", "customer"),
    supabase
      .from("products")
      .select("id, name, sku, quantity, low_stock_threshold, track_inventory, status")
      .eq("status", "active")
      .eq("track_inventory", true),
    supabase
      .from("orders")
      .select("id, order_number, status, payment_status, total, created_at, customer:profiles(first_name, last_name, email)")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const orders    = ordersRes.data    ?? [];
  const customers = customersRes.data ?? [];
  const products  = productsRes.data  ?? [];

  // ── Revenue ─────────────────────────────────────────────────
  const paid = orders.filter((o) => o.payment_status === "paid");

  const todayRevenue = paid
    .filter((o) => o.created_at >= todayStart)
    .reduce((s, o) => s + Number(o.total), 0);

  const monthRevenue = paid
    .filter((o) => o.created_at >= monthStart)
    .reduce((s, o) => s + Number(o.total), 0);

  const lastMonthRevenue = paid
    .filter((o) => o.created_at >= lastMonthStart && o.created_at < monthStart)
    .reduce((s, o) => s + Number(o.total), 0);

  const monthRevenueMom = lastMonthRevenue === 0
    ? null
    : ((monthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100;

  // ── Orders ───────────────────────────────────────────────────
  const pendingOrders = orders.filter((o) =>
    o.status === "pending" || o.status === "confirmed"
  ).length;

  // ── Customers ────────────────────────────────────────────────
  const newCustomers = customers.filter((c) => c.created_at >= monthStart).length;

  // ── Low stock ────────────────────────────────────────────────
  const lowStock: LowStockProduct[] = products
    .filter((p) => p.quantity <= p.low_stock_threshold)
    .map((p) => ({
      id:                  p.id,
      name:                p.name,
      sku:                 p.sku,
      quantity:            p.quantity,
      low_stock_threshold: p.low_stock_threshold,
    }))
    .slice(0, 6);

  // ── 14-day spark ─────────────────────────────────────────────
  const revenueByDay = paid
    .filter((o) => o.created_at >= fourteenAgo)
    .reduce<Record<string, number>>((acc, o) => {
      const day = o.created_at.slice(0, 10);
      acc[day] = (acc[day] ?? 0) + Number(o.total);
      return acc;
    }, {});

  const spark: SparkPoint[] = [];
  for (let i = 13; i >= 0; i--) {
    const d   = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    spark.push({
      date:    d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      revenue: revenueByDay[key] ?? 0,
    });
  }

  // ── Recent orders ─────────────────────────────────────────────
  const recentOrders: DashboardOrder[] = (recentOrdersRes.data ?? []).map((o: any) => ({
    id:             o.id,
    order_number:   o.order_number,
    status:         o.status,
    payment_status: o.payment_status,
    total:          Number(o.total),
    created_at:     o.created_at,
    customer_name:  o.customer
      ? [o.customer.first_name, o.customer.last_name].filter(Boolean).join(" ") || null
      : null,
    customer_email: o.customer?.email ?? null,
  }));

  return {
    stats: {
      todayRevenue,
      monthRevenue,
      monthRevenueMom,
      pendingOrders,
      totalOrders:   orders.length,
      totalCustomers: customers.length,
      newCustomers,
      lowStockCount: lowStock.length,
    },
    recentOrders,
    lowStock,
    spark,
  };
}
