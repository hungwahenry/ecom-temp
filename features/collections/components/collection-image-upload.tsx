"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { getImageUrl } from "../utils";

type Props = {
  collectionId: string;
  currentPath?: string | null;
  onUpload: (path: string) => void;
  onRemove: () => void;
  size?: "sm" | "md";
};

export function CollectionImageUpload({
  collectionId,
  currentPath,
  onUpload,
  onRemove,
  size = "md",
}: Props) {
  const dimensions = size === "sm" ? "h-20 w-20" : "h-48 w-48";
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsUploading(true);

    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop();
      const path = `collections/${collectionId}/cover.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(path, file, { upsert: true, contentType: file.type });

      if (uploadError) throw new Error(uploadError.message);

      onUpload(path);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        className={`border-input bg-muted relative flex cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed transition-colors hover:border-solid ${dimensions}`}
        onClick={() => !isUploading && inputRef.current?.click()}
      >
        {isUploading ? (
          <Loader2 className="text-muted-foreground h-6 w-6 animate-spin" />
        ) : currentPath ? (
          <>
            <Image
              src={getImageUrl(currentPath)}
              alt="Collection cover"
              fill
              className="object-cover"
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute right-1.5 top-1.5 h-6 w-6"
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
            >
              <X className="h-3 w-3" />
            </Button>
          </>
        ) : (
          <div className="text-muted-foreground flex flex-col items-center gap-1.5">
            <ImageIcon className="h-8 w-8" />
            <span className="text-xs">Upload image</span>
          </div>
        )}
      </div>

      {error && <p className="text-destructive text-xs">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
