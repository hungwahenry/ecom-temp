"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveHomeMarqueeAction } from "../actions";
import type { HomeMarqueeContent } from "../types";

export function HomeMarqueeForm({ content }: { content: HomeMarqueeContent }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveHomeMarqueeAction(fd);
      if (result.success) toast.success("Marquee section saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="marquee-brands">Brand Names</Label>
        <Textarea
          id="marquee-brands"
          name="brands"
          defaultValue={content.brands.join(", ")}
          placeholder="NIKE, ADIDAS, SUPREME, PALACE"
          rows={3}
        />
        <p className="text-xs text-muted-foreground">Comma-separated list. These scroll across the marquee strip.</p>
      </div>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Marquee"}
      </Button>
    </form>
  );
}
