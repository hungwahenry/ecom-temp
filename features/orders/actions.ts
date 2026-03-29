"use server";

import { revalidatePath } from "next/cache";
import { updateOrderStatus } from "./service";
import type { OrderStatus } from "./types";

export async function updateOrderStatusAction(
  id: string,
  status: OrderStatus,
): Promise<{ success: boolean; error?: string }> {
  const result = await updateOrderStatus(id, status);
  if (result.success) {
    revalidatePath("/backstage/orders");
    revalidatePath(`/backstage/orders/${id}`);
  }
  return result;
}
