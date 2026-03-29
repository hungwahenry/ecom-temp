import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Product } from "../types";

type Props = { product?: Product };

export function ProductSeoCard({ product }: Props) {
  return (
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
  );
}
