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
import { DeleteCollectionButton } from "./delete-collection-button";
import { getImageUrl } from "../utils";
import type { Collection } from "../types";

type Props = {
  collections: Collection[];
};

export function CollectionsTable({ collections }: Props) {
  if (collections.length === 0) {
    return (
      <div className="text-muted-foreground flex h-48 items-center justify-center rounded-lg border border-dashed text-sm">
        No collections yet. Create your first one.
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
            <TableHead>Slug</TableHead>
            <TableHead className="w-24 text-center">Position</TableHead>
            <TableHead className="w-24 text-center">Status</TableHead>
            <TableHead className="w-24 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {collections.map((collection) => (
            <TableRow key={collection.id}>
              <TableCell>
                <div className="bg-muted relative h-10 w-10 overflow-hidden rounded-md">
                  {collection.image_path ? (
                    <Image
                      src={getImageUrl(collection.image_path)}
                      alt={collection.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full" />
                  )}
                </div>
              </TableCell>
              <TableCell className="font-medium">{collection.name}</TableCell>
              <TableCell className="text-muted-foreground font-mono text-xs">
                {collection.slug}
              </TableCell>
              <TableCell className="text-center text-sm">
                {collection.position}
              </TableCell>
              <TableCell className="text-center">
                <Badge variant={collection.is_active ? "default" : "secondary"}>
                  {collection.is_active ? "Active" : "Inactive"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    asChild
                  >
                    <Link href={`/backstage/collections/${collection.id}/edit`}>
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </Button>
                  <DeleteCollectionButton
                    id={collection.id}
                    name={collection.name}
                    imagePath={collection.image_path}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
