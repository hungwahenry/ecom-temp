"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveHomeHeroAction } from "../actions";
import { ImageUpload } from "./image-upload";
import type { HomeHeroContent } from "../types";

export function HomeHeroForm({ content }: { content: HomeHeroContent }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveHomeHeroAction(fd);
      if (result.success) toast.success("Hero section saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="hero-badge">Badge Text</Label>
        <Input id="hero-badge" name="badge" defaultValue={content.badge} placeholder="New Season Drop" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="hero-heading">Heading</Label>
        <Input id="hero-heading" name="heading" defaultValue={content.heading} placeholder="Wear Your Story." required />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="hero-subheading">Subheading</Label>
        <Textarea id="hero-subheading" name="subheading" defaultValue={content.subheading} rows={2} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="hero-cta1-text">Primary CTA Text</Label>
          <Input id="hero-cta1-text" name="ctaPrimaryText" defaultValue={content.ctaPrimaryText} placeholder="Shop Now" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="hero-cta1-url">Primary CTA URL</Label>
          <Input id="hero-cta1-url" name="ctaPrimaryUrl" defaultValue={content.ctaPrimaryUrl} placeholder="/products" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="hero-cta2-text">Secondary CTA Text</Label>
          <Input id="hero-cta2-text" name="ctaSecondaryText" defaultValue={content.ctaSecondaryText} placeholder="Explore Collections" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="hero-cta2-url">Secondary CTA URL</Label>
          <Input id="hero-cta2-url" name="ctaSecondaryUrl" defaultValue={content.ctaSecondaryUrl} placeholder="/collections" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="hero-bgtext">Background Decorative Text</Label>
        <Input id="hero-bgtext" name="bgText" defaultValue={content.bgText} placeholder="STYLE" />
      </div>
      <div className="flex flex-col gap-2">
        <Label>Background Image <span className="text-xs text-muted-foreground font-normal">(optional — replaces solid black)</span></Label>
        <ImageUpload currentPath={content.imagePath} folder="site/hero" name="imagePath" label="Background" wide />
      </div>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Hero"}
      </Button>
    </form>
  );
}
