import { createClient } from "@/lib/supabase/server";

export type OrderSummary = {
  id: string;
  order_number: string;
  status: string;
  total: number;
  created_at: string;
};

export type OrderDetail = OrderSummary & {
  payment_status: string;
  subtotal: number;
  shipping_total: number;
  tax_total: number;
  notes: string | null;
  shipping_first_name: string;
  shipping_last_name: string;
  shipping_address1: string;
  shipping_address2: string | null;
  shipping_city: string;
  shipping_state: string | null;
  shipping_postal_code: string;
  shipping_country: string;
  items: OrderItem[];
};

export type OrderItem = {
  id: string;
  product_name: string;
  product_sku: string | null;
  price: number;
  quantity: number;
  subtotal: number;
};

export async function getOrderCount(userId: string): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("orders")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);
  return count ?? 0;
}

export async function getOrders(userId: string): Promise<OrderSummary[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("id, order_number, status, total, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return (data ?? []) as OrderSummary[];
}

export async function getRecentOrders(userId: string, limit = 3): Promise<OrderSummary[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("id, order_number, status, total, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data ?? []) as OrderSummary[];
}

export async function getOrder(id: string, userId: string): Promise<OrderDetail | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("*, items: order_items (id, product_name, product_sku, price, quantity, subtotal)")
    .eq("id", id)
    .eq("user_id", userId)
    .single();
  return data as OrderDetail | null;
}
