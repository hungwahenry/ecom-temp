"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createProductAction, updateProductAction } from "../actions";
import { ProductImagesUpload } from "./product-images-upload";
import { generateSlug } from "../utils";
import type { Collection } from "@/features/collections/types";
import type { ProductFull, ProductStatus } from "../types";

type Props = {
  product?: ProductFull;
  collections: Collection[];
};

export function ProductForm({ product, collections }: Props) {
  const router = useRouter();
  const isEditing = !!product;
  const generatedId = useId().replace(/:/g, "");
  const productId = product?.id ?? generatedId;

  const [isPending, setIsPending] = useState(false);
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [status, setStatus] = useState<ProductStatus>(product?.status ?? "draft");
  const [collectionId, setCollectionId] = useState(product?.collection_id ?? "");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">(product?.weight_unit ?? "kg");
  const [dimensionsUnit, setDimensionsUnit] = useState<"cm" | "in">(product?.dimensions_unit ?? "cm");
  const [tags, setTags] = useState<string[]>(product?.tags ?? []);
  const [tagInput, setTagInput] = useState("");
  const [trackInventory, setTrackInventory] = useState(product?.track_inventory ?? true);
  const [allowOverselling, setAllowOverselling] = useState(product?.allow_overselling ?? false);
  const slugEditedRef = useRef(isEditing);

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!slugEditedRef.current) setSlug(generateSlug(e.target.value));
  }

  function addTag(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter" && e.key !== ",") return;
    e.preventDefault();
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag)) setTags([...tags, tag]);
    setTagInput("");
  }

  function removeTag(tag: string) {
    setTags(tags.filter((t) => t !== tag));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    formData.set("slug", slug);
    formData.set("status", status);
    formData.set("collection_id", collectionId);
    formData.set("weight_unit", weightUnit);
    formData.set("dimensions_unit", dimensionsUnit);
    formData.set("tags", JSON.stringify(tags));
    formData.set("track_inventory", String(trackInventory));
    formData.set("allow_overselling", String(allowOverselling));

    const result = isEditing
      ? await updateProductAction(product.id, formData)
      : await createProductAction(formData);

    if (!result.success) {
      toast.error(result.error);
      setIsPending(false);
      return;
    }

    toast.success(isEditing ? "Product updated" : "Product created");
    router.push("/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <input type="hidden" name="id" value={productId} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* ── Left column ─────────────────────────────────── */}
        <div className="flex flex-col gap-6 lg:col-span-2">

          {/* Details */}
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

          {/* Images */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Images</h2>
            <ProductImagesUpload
              productId={productId}
              initialImages={product?.images}
              onChange={() => {}}
            />
          </div>

          {/* Pricing */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Pricing</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price" name="price" type="number"
                  min={0} step={0.01}
                  defaultValue={product?.price}
                  placeholder="0.00"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="compare_at_price">Compare-at price</Label>
                <Input
                  id="compare_at_price" name="compare_at_price" type="number"
                  min={0} step={0.01}
                  defaultValue={product?.compare_at_price ?? ""}
                  placeholder="0.00"
                />
                <p className="text-muted-foreground text-xs">Original price shown as strikethrough.</p>
              </div>
            </div>
          </div>

          {/* Inventory */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Inventory</h2>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sku">SKU</Label>
                  <Input
                    id="sku" name="sku"
                    defaultValue={product?.sku ?? ""}
                    placeholder="e.g. TSHIRT-WHT-S"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity" name="quantity" type="number"
                    min={0} step={1}
                    defaultValue={product?.quantity ?? 0}
                  />
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Track inventory</p>
                  <p className="text-muted-foreground text-xs">Monitor stock levels for this product.</p>
                </div>
                <Switch checked={trackInventory} onCheckedChange={setTrackInventory} />
              </div>

              {trackInventory && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="low_stock_threshold">Low stock threshold</Label>
                    <Input
                      id="low_stock_threshold" name="low_stock_threshold" type="number"
                      min={0} step={1}
                      defaultValue={product?.low_stock_threshold ?? 5}
                    />
                    <p className="text-muted-foreground text-xs">Alert when quantity reaches this number.</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Allow overselling</p>
                      <p className="text-muted-foreground text-xs">Continue selling when out of stock.</p>
                    </div>
                    <Switch checked={allowOverselling} onCheckedChange={setAllowOverselling} />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Shipping */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Shipping</h2>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="weight">Weight</Label>
                  <Input
                    id="weight" name="weight" type="number"
                    min={0} step={0.001}
                    defaultValue={product?.weight ?? ""}
                    placeholder="0.000"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label>Unit</Label>
                  <Select value={weightUnit} onValueChange={(v) => setWeightUnit(v as "kg" | "lb")}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">kg</SelectItem>
                      <SelectItem value="lb">lb</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label>Dimensions unit</Label>
                  <Select value={dimensionsUnit} onValueChange={(v) => setDimensionsUnit(v as "cm" | "in")}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cm">cm</SelectItem>
                      <SelectItem value="in">in</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {(["length", "width", "height"] as const).map((dim) => (
                  <div key={dim} className="flex flex-col gap-1.5">
                    <Label htmlFor={dim} className="capitalize">{dim}</Label>
                    <Input
                      id={dim} name={dim} type="number"
                      min={0} step={0.01}
                      defaultValue={(product as any)?.[dim] ?? ""}
                      placeholder="0.00"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SEO */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">SEO</h2>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="seo_title">Meta title</Label>
                <Input
                  id="seo_title" name="seo_title"
                  defaultValue={product?.seo_title ?? ""}
                  placeholder="70 characters max"
                  maxLength={70}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="seo_description">Meta description</Label>
                <Textarea
                  id="seo_description" name="seo_description"
                  defaultValue={product?.seo_description ?? ""}
                  placeholder="160 characters max"
                  maxLength={160}
                  rows={3}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Right column ─────────────────────────────────── */}
        <div className="flex flex-col gap-6">

          {/* Status */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Status</h2>
            <Select value={status} onValueChange={(v) => setStatus(v as ProductStatus)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Collection */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Collection</h2>
            <Select value={collectionId} onValueChange={setCollectionId}>
              <SelectTrigger><SelectValue placeholder="No collection" /></SelectTrigger>
              <SelectContent>
                {collections.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tags */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Tags</h2>
            <div className="flex flex-col gap-3">
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <button type="button" onClick={() => removeTag(tag)}>
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              <Input
                placeholder="Add tag, press Enter"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={addTag}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEditing ? "Save changes" : "Create product"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.push("/products")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
