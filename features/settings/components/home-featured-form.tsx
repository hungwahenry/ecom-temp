"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveHomeFeaturedAction } from "../actions";
import type { HomeFeaturedContent } from "../types";

export function HomeFeaturedForm({ content }: { content: HomeFeaturedContent }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveHomeFeaturedAction(fd);
      if (result.success) toast.success("Featured Products section saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="feat-label">Section Label</Label>
          <Input id="feat-label" name="label" defaultValue={content.label} placeholder="Just Dropped" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="feat-heading">Heading</Label>
          <Input id="feat-heading" name="heading" defaultValue={content.heading} placeholder="New Arrivals" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="feat-limit">Number of Products</Label>
          <Input
            id="feat-limit"
            name="limit"
            type="number"
            min={1}
            max={12}
            defaultValue={content.limit}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="feat-viewall">View All Link Text</Label>
          <Input id="feat-viewall" name="viewAllText" defaultValue={content.viewAllText} placeholder="View All" />
        </div>
      </div>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Featured Products"}
      </Button>
    </form>
  );
}
