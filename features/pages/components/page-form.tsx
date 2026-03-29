"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { RichTextEditor } from "./rich-text-editor";
import { createPageAction, updatePageAction } from "../actions";
import type { Page } from "../types";

function generateSlug(title: string) {
  return title.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function PageForm({ page }: { page?: Page }) {
  const router    = useRouter();
  const isEditing = !!page;

  const [isPending, setIsPending] = useState(false);
  const [status, setStatus]       = useState<"draft" | "published">(page?.status ?? "draft");
  const [slug, setSlug]           = useState(page?.slug ?? "");
  const [content, setContent]     = useState(page?.content ?? "");
  const slugEditedRef             = useRef(isEditing);

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!slugEditedRef.current) setSlug(generateSlug(e.target.value));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);

    const formData = new FormData(e.currentTarget);
    formData.set("slug", slug);
    formData.set("status", status);
    formData.set("content", content);

    const result = isEditing
      ? await updatePageAction(page.id, formData)
      : await createPageAction(formData);

    if (!result.success) {
      toast.error(result.error);
      setIsPending(false);
      return;
    }

    toast.success(isEditing ? "Page updated" : "Page created");
    router.push("/backstage/pages");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        {/* Main */}
        <div className="flex flex-col gap-6 lg:col-span-2">

          {/* Content */}
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Content</h2>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  defaultValue={page?.title}
                  onChange={handleTitleChange}
                  placeholder="e.g. About Us"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="slug">Slug</Label>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">/pages/</span>
                  <Input
                    id="slug"
                    value={slug}
                    onChange={(e) => { slugEditedRef.current = true; setSlug(e.target.value); }}
                    placeholder="about-us"
                    required
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Content</Label>
                <RichTextEditor
                  defaultValue={page?.content ?? ""}
                  onChange={setContent}
                />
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
                  id="seo_title"
                  name="seo_title"
                  defaultValue={page?.seo_title ?? ""}
                  placeholder="Leave blank to use page title"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="seo_description">Meta description</Label>
                <Textarea
                  id="seo_description"
                  name="seo_description"
                  defaultValue={page?.seo_description ?? ""}
                  placeholder="Short description for search engines…"
                  rows={3}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="rounded-lg border p-6">
            <h2 className="mb-4 text-sm font-medium">Visibility</h2>
            <div className="flex flex-col gap-3">
              {(["published", "draft"] as const).map((s) => (
                <label
                  key={s}
                  className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 transition-colors ${
                    status === s ? "border-foreground bg-secondary/30" : "border-border hover:border-foreground/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="status_radio"
                    value={s}
                    checked={status === s}
                    onChange={() => setStatus(s)}
                    className="accent-black dark:accent-white"
                  />
                  <div>
                    <p className="text-sm font-medium capitalize">{s}</p>
                    <p className="text-muted-foreground text-xs">
                      {s === "published" ? "Visible to visitors" : "Hidden from visitors"}
                    </p>
                  </div>
                </label>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="flex flex-col gap-2">
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isEditing ? "Save changes" : "Create page"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => router.push("/backstage/pages")}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
