"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, Loader2, X, GripVertical } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { getImageUrl } from "../utils";
import type { ProductImage } from "../types";

export type LocalImage = {
  id: string;       // DB id (if persisted) or temp key
  path: string;
  alt: string | null;
  position: number;
  persisted: boolean;
};

type Props = {
  productId: string;
  initialImages?: ProductImage[];
  onChange: (images: LocalImage[]) => void;
};

export function ProductImagesUpload({ productId, initialImages = [], onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<LocalImage[]>(
    initialImages.map((img) => ({ ...img, persisted: true })),
  );
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update(next: LocalImage[]) {
    const reordered = next.map((img, i) => ({ ...img, position: i }));
    setImages(reordered);
    onChange(reordered);
  }

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    setError(null);
    setIsUploading(true);

    try {
      const supabase = createClient();
      const uploaded: LocalImage[] = [];

      for (const file of files) {
        const position = images.length + uploaded.length;
        const ext = file.name.split(".").pop();
        const path = `products/${productId}/${position}_${Date.now()}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("images")
          .upload(path, file, { upsert: true, contentType: file.type });

        if (uploadError) throw new Error(uploadError.message);

        uploaded.push({
          id:        crypto.randomUUID(),
          path,
          alt:       null,
          position,
          persisted: false,
        });
      }

      update([...images, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function removeImage(id: string) {
    update(images.filter((img) => img.id !== id));
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        {images.map((img) => (
          <div
            key={img.id}
            className="group bg-muted relative h-24 w-24 overflow-hidden rounded-lg border"
          >
            <Image
              src={getImageUrl(img.path)}
              alt={img.alt ?? "Product image"}
              fill
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => removeImage(img.id)}
              className="bg-destructive text-destructive-foreground absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => !isUploading && inputRef.current?.click()}
          className="border-input bg-muted text-muted-foreground flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed text-xs transition-colors hover:border-solid"
        >
          {isUploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <ImageIcon className="h-5 w-5" />
              <span>Add image</span>
            </>
          )}
        </button>
      </div>

      {error && <p className="text-destructive text-xs">{error}</p>}
      <p className="text-muted-foreground text-xs">
        JPEG, PNG or WebP · Max 5 MB per image
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={handleFiles}
      />
    </div>
  );
}
