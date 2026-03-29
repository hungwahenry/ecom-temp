"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImageIcon, Loader2, Upload, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { getImageUrl } from "@/features/products/utils";

type Props = {
  /** Current storage path (e.g. "site/logo.png") */
  currentPath: string | null;
  /** Storage folder prefix, e.g. "site" */
  folder: string;
  /** The form field name — carries the path value on submit */
  name: string;
  label?: string;
  /** Show as a wide banner rather than a square thumbnail */
  wide?: boolean;
};

export function ImageUpload({ currentPath, folder, name, label = "Image", wide = false }: Props) {
  const [path, setPath]         = useState<string | null>(currentPath);
  const [uploading, setUploading] = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const inputRef                = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop();
      const storagePath = `${folder}/${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(storagePath, file, { upsert: true, contentType: file.type });
      if (uploadError) throw new Error(uploadError.message);
      setPath(storagePath);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const previewCls = wide
    ? "relative h-32 w-full overflow-hidden rounded-lg border bg-muted"
    : "relative h-20 w-20 overflow-hidden rounded-lg border bg-muted";

  return (
    <div className="flex flex-col gap-2">
      {/* Hidden form field carries the path on submission */}
      <input type="hidden" name={name} value={path ?? ""} />

      {path ? (
        <div className={previewCls}>
          <Image src={getImageUrl(path)} alt={label} fill className="object-contain" />
          <button
            type="button"
            onClick={() => setPath(null)}
            className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ) : (
        <div
          className={`${previewCls} flex cursor-pointer flex-col items-center justify-center gap-1 border-dashed text-xs text-muted-foreground`}
          onClick={() => inputRef.current?.click()}
        >
          <ImageIcon className="h-5 w-5" />
          <span>No image</span>
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="self-start"
      >
        {uploading ? (
          <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
        ) : (
          <Upload className="mr-2 h-3.5 w-3.5" />
        )}
        {uploading ? "Uploading…" : `Upload ${label}`}
      </Button>

      {error && <p className="text-xs text-destructive">{error}</p>}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}
