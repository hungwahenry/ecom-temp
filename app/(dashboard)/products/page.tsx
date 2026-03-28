import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProducts } from "@/features/products/service";
import { ProductsTable } from "@/features/products/components/products-table";

export default async function ProductsPage() {
  const result = await getProducts();

  if (!result.success) {
    return (
      <p className="text-destructive text-sm">
        Failed to load products: {result.error}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {result.data.length} product{result.data.length !== 1 ? "s" : ""}
        </p>
        <Button asChild>
          <Link href="/products/new">
            <Plus className="mr-2 h-4 w-4" />
            New product
          </Link>
        </Button>
      </div>
      <ProductsTable products={result.data as any} />
    </div>
  );
}
