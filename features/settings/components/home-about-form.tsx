"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveHomeAboutAction } from "../actions";
import { ImageUpload } from "./image-upload";
import type { HomeAboutContent } from "../types";

export function HomeAboutForm({ content }: { content: HomeAboutContent }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveHomeAboutAction(fd);
      if (result.success) toast.success("About section saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="about-label">Section Label</Label>
          <Input id="about-label" name="label" defaultValue={content.label} placeholder="Our Story" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="about-heading">Heading</Label>
          <Input id="about-heading" name="heading" defaultValue={content.heading} placeholder="Built From The Streets Up." required />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="about-p1">Paragraph 1</Label>
        <Textarea id="about-p1" name="paragraph1" defaultValue={content.paragraph1} rows={3} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="about-p2">Paragraph 2</Label>
        <Textarea id="about-p2" name="paragraph2" defaultValue={content.paragraph2} rows={3} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="about-link-text">Link Text</Label>
          <Input id="about-link-text" name="linkText" defaultValue={content.linkText} placeholder="Read Our Story" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="about-link-url">Link URL</Label>
          <Input id="about-link-url" name="linkUrl" defaultValue={content.linkUrl} placeholder="/about" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label>Section Image <span className="text-xs text-muted-foreground font-normal">(optional — replaces placeholder)</span></Label>
        <ImageUpload currentPath={content.imagePath} folder="site/about" name="imagePath" label="Image" wide />
      </div>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save About Section"}
      </Button>
    </form>
  );
}
