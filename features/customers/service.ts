import { createAdminClient } from "@/lib/supabase/admin";
import type { CustomerDetail, CustomerRow } from "./types";

export async function getCustomers(): Promise<
  { success: true; data: CustomerRow[] } | { success: false; error: string }
> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("*, orders(count)")
    .order("created_at", { ascending: false });

  if (error) return { success: false, error: error.message };

  const rows: CustomerRow[] = data.map((row) => ({
    id: row.id,
    email: row.email,
    first_name: row.first_name,
    last_name: row.last_name,
    phone: row.phone,
    role: row.role,
    created_at: row.created_at,
    order_count: (row.orders as { count: number }[])?.[0]?.count ?? 0,
  }));

  return { success: true, data: rows };
}

export async function getCustomerById(id: string): Promise<
  { success: true; data: CustomerDetail } | { success: false; error: string }
> {
  const supabase = createAdminClient();

  const [profileRes, addressesRes, ordersRes] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", id).single(),
    supabase
      .from("addresses")
      .select("id, label, first_name, last_name, address1, address2, city, state, postal_code, country, is_default")
      .eq("user_id", id)
      .order("is_default", { ascending: false }),
    supabase
      .from("orders")
      .select("id, order_number, status, payment_status, total, created_at")
      .eq("user_id", id)
      .order("created_at", { ascending: false }),
  ]);

  if (profileRes.error) return { success: false, error: profileRes.error.message };
  if (!profileRes.data)  return { success: false, error: "Customer not found" };

  const orders = ordersRes.data ?? [];
  const total_spent = orders
    .filter((o) => o.payment_status === "paid")
    .reduce((sum, o) => sum + Number(o.total), 0);

  return {
    success: true,
    data: {
      ...profileRes.data,
      addresses: addressesRes.data ?? [],
      orders,
      total_spent,
    },
  };
}
