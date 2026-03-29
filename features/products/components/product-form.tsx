"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createProductAction, updateProductAction } from "../actions";
import { ProductImagesUpload, type LocalImage } from "./product-images-upload";
import { ProductDetailsCard } from "./product-details-card";
import { ProductPricingCard } from "./product-pricing-card";
import { ProductInventoryCard } from "./product-inventory-card";
import { ProductShippingCard } from "./product-shipping-card";
import { ProductSeoCard } from "./product-seo-card";
import { ProductStatusCard } from "./product-status-card";
import { ProductCollectionCard } from "./product-collection-card";
import { ProductTagsCard } from "./product-tags-card";
import type { Collection } from "@/features/collections/types";
import type { ProductFull } from "../types";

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
  const [images, setImages] = useState<LocalImage[]>(
    (product?.images ?? []).map((img) => ({ ...img, persisted: true })),
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    // images state is managed here; tags/status/collection etc. write hidden inputs themselves
    formData.set("images", JSON.stringify(images));

    // Compute which persisted images were removed so the action can clean them up
    const originalIds = new Set((product?.images ?? []).map((i) => i.id));
    const currentIds = new Set(images.filter((i) => i.persisted).map((i) => i.id));
    const deletedImages = (product?.images ?? []).filter((i) => !currentIds.has(i.id));
    formData.set("deleted_images", JSON.stringify(deletedImages));

    const result = isEditing
      ? await updateProductAction(product.id, formData)
      : await createProductAction(formData);

    if (!result.success) {
      toast.error(result.error);
      setIsPending(false);
      return;
    }

    toast.success(isEditing ? "Product updated" : "Product created");
    router.push("/backstage/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <input type="hidden" name="id" value={productId} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* ── Left column ─────────────────────────────────── */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <ProductDetailsCard product={product} />

          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Images</h2>
            <ProductImagesUpload
              productId={productId}
              initialImages={product?.images}
              onChange={setImages}
            />
          </div>

          <ProductShippingCard product={product} />
          <ProductSeoCard product={product} />
        </div>

        {/* ── Right column ─────────────────────────────────── */}
        <div className="flex flex-col gap-6">
          <ProductStatusCard defaultValue={product?.status} />
          <ProductPricingCard product={product} />
          <ProductInventoryCard product={product} />
          <ProductCollectionCard
            collections={collections}
            defaultValue={product?.collection_id ?? ""}
          />
          <ProductTagsCard defaultValue={product?.tags} />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEditing ? "Save changes" : "Create product"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.push("/backstage/products")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
