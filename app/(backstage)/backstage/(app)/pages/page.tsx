import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPages } from "@/features/pages/service";
import { PagesTable } from "@/features/pages/components/pages-table";

export default async function PagesListPage() {
  const result = await getPages();

  if (!result.success) {
    return <p className="text-destructive text-sm">Failed to load pages: {result.error}</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm">
          {result.data.length} page{result.data.length !== 1 ? "s" : ""}
        </p>
        <Button asChild>
          <Link href="/backstage/pages/new">
            <Plus className="mr-2 h-4 w-4" />
            New page
          </Link>
        </Button>
      </div>
      <PagesTable pages={result.data} />
    </div>
  );
}
