import Link from "next/link";
import { getOrders } from "@/features/orders/service";
import { OrdersTable } from "@/features/orders/components/orders-table";
import type { OrderStatus } from "@/features/orders/types";

const STATUSES: { label: string; value: OrderStatus | "all" }[] = [
  { label: "All",        value: "all" },
  { label: "Pending",    value: "pending" },
  { label: "Confirmed",  value: "confirmed" },
  { label: "Processing", value: "processing" },
  { label: "Shipped",    value: "shipped" },
  { label: "Delivered",  value: "delivered" },
  { label: "Cancelled",  value: "cancelled" },
  { label: "Refunded",   value: "refunded" },
];

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const activeStatus = STATUSES.find((s) => s.value === status)?.value ?? "all";

  const result = await getOrders(
    activeStatus !== "all" ? (activeStatus as OrderStatus) : undefined,
  );

  if (!result.success) {
    return <p className="text-destructive text-sm">Failed to load orders: {result.error}</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-1 border-b pb-0">
        {STATUSES.map((s) => {
          const isActive = s.value === activeStatus;
          return (
            <Link
              key={s.value}
              href={s.value === "all" ? "/backstage/orders" : `/backstage/orders?status=${s.value}`}
              className={`rounded-t px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-b-2 border-foreground text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {result.data.length} order{result.data.length !== 1 ? "s" : ""}
        </p>
      </div>

      <OrdersTable orders={result.data} />
    </div>
  );
}
