"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveHomeCtaAction } from "../actions";
import type { HomeCtaContent } from "../types";

export function HomeCtaForm({ content }: { content: HomeCtaContent }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveHomeCtaAction(fd);
      if (result.success) toast.success("CTA section saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cta-label">Section Label</Label>
          <Input id="cta-label" name="label" defaultValue={content.label} placeholder="Don't Miss Out" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cta-bgtext">Background Decorative Text</Label>
          <Input id="cta-bgtext" name="bgText" defaultValue={content.bgText} placeholder="DROP" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cta-heading">Heading</Label>
          <Input id="cta-heading" name="heading" defaultValue={content.heading} placeholder="Next Drop" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cta-subheading">Subheading</Label>
          <Input id="cta-subheading" name="subheading" defaultValue={content.subheading} placeholder="Coming Soon" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cta-body">Body Text</Label>
        <Textarea id="cta-body" name="body" defaultValue={content.body} rows={2} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="cta-button">Button Text</Label>
        <Input id="cta-button" name="buttonText" defaultValue={content.buttonText} placeholder="Notify Me" />
      </div>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save CTA Section"}
      </Button>
    </form>
  );
}
