import Image from "next/image";
import Link from "next/link";
import { Pencil } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DeleteProductButton } from "./delete-product-button";
import { getImageUrl, isLowStock } from "../utils";
import type { Product, ProductImage } from "../types";

type ProductRow = Product & { images: ProductImage[] };

type Props = { products: ProductRow[] };

const statusVariant: Record<string, "default" | "secondary" | "outline"> = {
  active:   "default",
  draft:    "secondary",
  archived: "outline",
};

export function ProductsTable({ products }: Props) {
  if (products.length === 0) {
    return (
      <div className="text-muted-foreground flex h-48 items-center justify-center rounded-lg border border-dashed text-sm">
        No products yet. Create your first one.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="w-28">Status</TableHead>
            <TableHead className="w-28 text-right">Price</TableHead>
            <TableHead className="w-28 text-right">Stock</TableHead>
            <TableHead className="w-24 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            const cover = product.images.find((img) => img.position === 0);
            const low = isLowStock(product.quantity, product.low_stock_threshold, product.track_inventory);

            return (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="bg-muted relative h-10 w-10 overflow-hidden rounded-md">
                    {cover ? (
                      <Image
                        src={getImageUrl(cover.path)}
                        alt={cover.alt ?? product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full" />
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{product.name}</span>
                    <span className="text-muted-foreground font-mono text-xs">{product.slug}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[product.status] ?? "secondary"}>
                    {product.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-sm">
                  ${Number(product.price).toFixed(2)}
                </TableCell>
                <TableCell className="text-right">
                  <span className={`text-sm ${low ? "text-destructive font-medium" : ""}`}>
                    {product.quantity}
                    {low && " ⚠"}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                      <Link href={`/backstage/products/${product.id}/edit`}>
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </Button>
                    <DeleteProductButton id={product.id} name={product.name} />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
