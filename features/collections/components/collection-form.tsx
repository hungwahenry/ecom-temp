"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { createCollectionAction, updateCollectionAction } from "../actions";
import { CollectionImageUpload } from "./collection-image-upload";
import { generateSlug } from "../utils";
import type { Collection } from "../types";

type Props = {
  collection?: Collection;
};

export function CollectionForm({ collection }: Props) {
  const router = useRouter();
  const isEditing = !!collection;

  // Stable UUID for new collections — used for the storage path before DB insert
  const generatedId = useId().replace(/:/g, "");
  const collectionId = collection?.id ?? generatedId;

  const [isPending, setIsPending] = useState(false);
  const [isActive, setIsActive] = useState(collection?.is_active ?? true);
  const [imagePath, setImagePath] = useState<string | null>(
    collection?.image_path ?? null,
  );
  const [slug, setSlug] = useState(collection?.slug ?? "");
  const slugEditedRef = useRef(isEditing); // don't auto-generate slug when editing

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!slugEditedRef.current) {
      setSlug(generateSlug(e.target.value));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    formData.set("slug", slug);
    formData.set("is_active", String(isActive));
    formData.set("image_path", imagePath ?? "");

    const result = isEditing
      ? await updateCollectionAction(collection.id, formData)
      : await createCollectionAction(formData);

    if (!result.success) {
      toast.error(result.error);
      setIsPending(false);
      return;
    }

    toast.success(isEditing ? "Collection updated" : "Collection created");
    router.push("/backstage/collections");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Hidden fields */}
      <input type="hidden" name="id" value={collectionId} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main fields */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Details</h2>
            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <CollectionImageUpload
                  collectionId={collectionId}
                  currentPath={imagePath}
                  onUpload={setImagePath}
                  onRemove={() => setImagePath(null)}
                  size="sm"
                />
                <div className="flex flex-1 flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      defaultValue={collection?.name}
                      onChange={handleNameChange}
                      placeholder="e.g. Summer Collection"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="slug">Slug</Label>
                    <Input
                      id="slug"
                      name="slug"
                      value={slug}
                      onChange={(e) => {
                        slugEditedRef.current = true;
                        setSlug(e.target.value);
                      }}
                      placeholder="e.g. summer-collection"
                      required
                    />
                    <p className="text-muted-foreground text-xs">
                      URL-safe identifier. Auto-generated from name.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  defaultValue={collection?.description ?? ""}
                  placeholder="Describe this collection…"
                  rows={4}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar fields */}
        <div className="flex flex-col gap-6">
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Settings</h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="is_active">Active</Label>
                <Switch
                  id="is_active"
                  checked={isActive}
                  onCheckedChange={setIsActive}
                />
              </div>
              <Separator />
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="position">Position</Label>
                <Input
                  id="position"
                  name="position"
                  type="number"
                  min={0}
                  defaultValue={collection?.position ?? 0}
                />
                <p className="text-muted-foreground text-xs">
                  Lower number appears first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isEditing ? "Save changes" : "Create collection"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/backstage/collections")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
