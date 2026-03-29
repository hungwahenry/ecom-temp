import { getCustomers } from "@/features/customers/service";
import { CustomersTable } from "@/features/customers/components/customers-table";

export default async function CustomersPage() {
  const result = await getCustomers();

  if (!result.success) {
    return <p className="text-destructive text-sm">Failed to load customers: {result.error}</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {result.data.length} customer{result.data.length !== 1 ? "s" : ""}
        </p>
      </div>
      <CustomersTable customers={result.data} />
    </div>
  );
}
