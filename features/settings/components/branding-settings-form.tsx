"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { saveBrandingSettingsAction } from "../actions";
import { ImageUpload } from "./image-upload";
import type { BrandingSettings } from "../types";

export function BrandingSettingsForm({ settings }: { settings: BrandingSettings }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveBrandingSettingsAction(fd);
      if (result.success) toast.success("Branding settings saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Logo */}
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-sm font-medium">Logo</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Shown in the header and footer. Recommended: transparent PNG, min 200×60 px.</p>
        </div>
        <ImageUpload
          currentPath={settings.brand_logo_path}
          folder="site"
          name="brand_logo_path"
          label="Logo"
          wide
        />
      </div>

      <Separator />

      {/* Favicon */}
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-sm font-medium">Favicon</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Shown in browser tabs. Recommended: 32×32 or 64×64 px PNG.</p>
        </div>
        <ImageUpload
          currentPath={settings.brand_favicon_path}
          folder="site"
          name="brand_favicon_path"
          label="Favicon"
        />
      </div>

      <Separator />

      {/* Colors */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-medium">Brand Colors</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Used as reference — apply via your CSS theme variables.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="brand_primary_color">Primary Color</Label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                id="brand_primary_color_picker"
                defaultValue={settings.brand_primary_color}
                className="h-9 w-10 cursor-pointer rounded border border-input p-0.5"
                onChange={(e) => {
                  const input = document.getElementById("brand_primary_color") as HTMLInputElement;
                  if (input) input.value = e.target.value;
                }}
              />
              <Input
                id="brand_primary_color"
                name="brand_primary_color"
                defaultValue={settings.brand_primary_color}
                placeholder="#000000"
                pattern="^#[0-9A-Fa-f]{6}$"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="brand_secondary_color">Secondary Color</Label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                id="brand_secondary_color_picker"
                defaultValue={settings.brand_secondary_color}
                className="h-9 w-10 cursor-pointer rounded border border-input p-0.5"
                onChange={(e) => {
                  const input = document.getElementById("brand_secondary_color") as HTMLInputElement;
                  if (input) input.value = e.target.value;
                }}
              />
              <Input
                id="brand_secondary_color"
                name="brand_secondary_color"
                defaultValue={settings.brand_secondary_color}
                placeholder="#ffffff"
                pattern="^#[0-9A-Fa-f]{6}$"
              />
            </div>
          </div>
        </div>
      </div>

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}
