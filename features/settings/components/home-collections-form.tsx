"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveHomeCollectionsAction } from "../actions";
import type { HomeCollectionsContent } from "../types";

export function HomeCollectionsForm({ content }: { content: HomeCollectionsContent }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveHomeCollectionsAction(fd);
      if (result.success) toast.success("Collections section saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="col-label">Section Label</Label>
          <Input id="col-label" name="label" defaultValue={content.label} placeholder="Browse by Category" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="col-heading">Heading</Label>
          <Input id="col-heading" name="heading" defaultValue={content.heading} placeholder="Collections" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="col-limit">Number of Collections</Label>
          <Input
            id="col-limit"
            name="limit"
            type="number"
            min={1}
            max={8}
            defaultValue={content.limit}
          />
          <p className="text-xs text-muted-foreground">Collections are ordered by their position setting.</p>
        </div>
      </div>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Collections"}
      </Button>
    </form>
  );
}
