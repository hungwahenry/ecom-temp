import { createAdminClient } from "@/lib/supabase/admin";
import type { AdminOrderDetail, AdminOrderRow, OrderStatus } from "./types";

export async function getOrders(status?: OrderStatus): Promise<
  { success: true; data: AdminOrderRow[] } | { success: false; error: string }
> {
  const supabase = createAdminClient();

  let query = supabase
    .from("orders")
    .select("id, order_number, status, payment_status, total, created_at, customer: profiles(first_name, last_name, email)")
    .order("created_at", { ascending: false });

  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return { success: false, error: error.message };
  return { success: true, data: data as unknown as AdminOrderRow[] };
}

export async function getOrderById(id: string): Promise<
  { success: true; data: AdminOrderDetail } | { success: false; error: string }
> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      customer: profiles (id, first_name, last_name, email, phone),
      items:    order_items (id, product_name, product_sku, price, quantity, subtotal)
    `)
    .eq("id", id)
    .single();

  if (error) return { success: false, error: error.message };
  return { success: true, data: data as unknown as AdminOrderDetail };
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<{ success: boolean; error?: string }> {
  const supabase = createAdminClient();
  const { error } = await supabase.from("orders").update({ status }).eq("id", id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}
