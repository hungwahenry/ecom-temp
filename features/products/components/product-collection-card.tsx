"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Collection } from "@/features/collections/types";

type Props = {
  collections: Collection[];
  defaultValue?: string;
};

export function ProductCollectionCard({ collections, defaultValue = "" }: Props) {
  const [collectionId, setCollectionId] = useState(defaultValue);

  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-4 text-sm font-medium">Collection</h2>
      <input type="hidden" name="collection_id" value={collectionId} />
      <Select value={collectionId} onValueChange={setCollectionId}>
        <SelectTrigger><SelectValue placeholder="No collection" /></SelectTrigger>
        <SelectContent>
          {collections.map((c) => (
            <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
