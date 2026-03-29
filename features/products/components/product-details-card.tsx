"use client";

import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateSlug } from "../utils";
import type { ProductFull } from "../types";

type Props = { product?: ProductFull };

export function ProductDetailsCard({ product }: Props) {
  const [slug, setSlug] = useState(product?.slug ?? "");
  const slugEditedRef = useRef(!!product);

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!slugEditedRef.current) setSlug(generateSlug(e.target.value));
  }

  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-4 text-sm font-medium">Details</h2>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name" name="name"
            defaultValue={product?.name}
            onChange={handleNameChange}
            placeholder="e.g. Classic White T-Shirt"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug" name="slug"
            value={slug}
            onChange={(e) => { slugEditedRef.current = true; setSlug(e.target.value); }}
            placeholder="e.g. classic-white-t-shirt"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description" name="description"
            defaultValue={product?.description ?? ""}
            placeholder="Describe the product…"
            rows={5}
          />
        </div>
      </div>
    </div>
  );
}
