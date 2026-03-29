"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveSeoSettingsAction } from "../actions";
import { ImageUpload } from "./image-upload";
import type { SeoSettings } from "../types";

export function SeoSettingsForm({ settings }: { settings: SeoSettings }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveSeoSettingsAction(fd);
      if (result.success) toast.success("SEO settings saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="seo_title_template">Page Title Template</Label>
        <Input
          id="seo_title_template"
          name="seo_title_template"
          defaultValue={settings.seo_title_template}
          placeholder="{page} | {store_name}"
        />
        <p className="text-xs text-muted-foreground">
          Use <code className="text-xs">{"{page}"}</code> for the page name and <code className="text-xs">{"{store_name}"}</code> for the store name.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="seo_description">Default Meta Description</Label>
        <Textarea
          id="seo_description"
          name="seo_description"
          defaultValue={settings.seo_description}
          placeholder="A short description of your store for search engines"
          rows={3}
        />
        <p className="text-xs text-muted-foreground">Recommended: 120–160 characters.</p>
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <Label>Default OG Image</Label>
          <p className="text-xs text-muted-foreground mt-0.5">Shown when pages are shared on social media. Recommended: 1200×630 px.</p>
        </div>
        <ImageUpload
          currentPath={settings.seo_og_image_path}
          folder="site"
          name="seo_og_image_path"
          label="OG Image"
          wide
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="seo_ga_id">Google Analytics / GTM ID</Label>
        <Input
          id="seo_ga_id"
          name="seo_ga_id"
          defaultValue={settings.seo_ga_id ?? ""}
          placeholder="G-XXXXXXXXXX or GTM-XXXXXXX"
        />
      </div>

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}
