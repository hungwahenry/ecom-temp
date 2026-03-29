"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveGeneralSettingsAction } from "../actions";
import type { GeneralSettings } from "../types";

export function GeneralSettingsForm({ settings }: { settings: GeneralSettings }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveGeneralSettingsAction(fd);
      if (result.success) toast.success("General settings saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="store_name">Store Name</Label>
          <Input id="store_name" name="store_name" defaultValue={settings.store_name} placeholder="My Store" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="store_tagline">Tagline</Label>
          <Input id="store_tagline" name="store_tagline" defaultValue={settings.store_tagline} placeholder="Short catchy line" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="store_description">Description</Label>
        <Textarea
          id="store_description"
          name="store_description"
          defaultValue={settings.store_description}
          placeholder="A brief description of your store"
          rows={3}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="store_email">Contact Email</Label>
          <Input id="store_email" name="store_email" type="email" defaultValue={settings.store_email} placeholder="hello@mystore.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="store_phone">Phone</Label>
          <Input id="store_phone" name="store_phone" type="tel" defaultValue={settings.store_phone} placeholder="+1 555 000 0000" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="store_address">Address</Label>
        <Input id="store_address" name="store_address" defaultValue={settings.store_address} placeholder="123 Main St, City, State 00000" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="store_timezone">Timezone</Label>
        <Input id="store_timezone" name="store_timezone" defaultValue={settings.store_timezone} placeholder="America/New_York" />
        <p className="text-xs text-muted-foreground">IANA timezone identifier (e.g. America/Los_Angeles)</p>
      </div>

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}
