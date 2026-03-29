"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveHomeBrandsAction } from "../actions";
import type { HomeBrandsContent } from "../types";

export function HomeBrandsForm({ content }: { content: HomeBrandsContent }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveHomeBrandsAction(fd);
      if (result.success) toast.success("Brands section saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="brands-label">Section Label</Label>
          <Input id="brands-label" name="label" defaultValue={content.label} placeholder="Partnerships & Collabs" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="brands-heading">Heading</Label>
          <Input id="brands-heading" name="heading" defaultValue={content.heading} placeholder="Our Brands" required />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="brands-list">Brand Names</Label>
        <Textarea
          id="brands-list"
          name="brands"
          defaultValue={content.brands.join(", ")}
          placeholder="NIKE, ADIDAS, SUPREME, PALACE"
          rows={3}
        />
        <p className="text-xs text-muted-foreground">Comma-separated list. Displayed in a grid on the homepage.</p>
      </div>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Brands"}
      </Button>
    </form>
  );
}
