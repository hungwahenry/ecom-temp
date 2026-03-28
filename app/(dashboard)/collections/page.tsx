import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCollections } from "@/features/collections/service";
import { CollectionsTable } from "@/features/collections/components/collections-table";

export default async function CollectionsPage() {
  const result = await getCollections();

  if (!result.success) {
    return (
      <p className="text-destructive text-sm">
        Failed to load collections: {result.error}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm">
            {result.data.length} collection{result.data.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button asChild>
          <Link href="/collections/new">
            <Plus className="mr-2 h-4 w-4" />
            New collection
          </Link>
        </Button>
      </div>

      <CollectionsTable collections={result.data} />
    </div>
  );
}
