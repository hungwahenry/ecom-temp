"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { saveSocialSettingsAction } from "../actions";
import type { SocialSettings } from "../types";

const SOCIAL_FIELDS = [
  { key: "social_instagram", label: "Instagram",  placeholder: "https://instagram.com/yourhandle" },
  { key: "social_facebook",  label: "Facebook",   placeholder: "https://facebook.com/yourpage" },
  { key: "social_twitter",   label: "X / Twitter", placeholder: "https://x.com/yourhandle" },
  { key: "social_tiktok",    label: "TikTok",     placeholder: "https://tiktok.com/@yourhandle" },
  { key: "social_youtube",   label: "YouTube",    placeholder: "https://youtube.com/@yourchannel" },
  { key: "social_pinterest", label: "Pinterest",  placeholder: "https://pinterest.com/yourprofile" },
] as const;

export function SocialSettingsForm({ settings }: { settings: SocialSettings }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveSocialSettingsAction(fd);
      if (result.success) toast.success("Social links saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {SOCIAL_FIELDS.map(({ key, label, placeholder }) => (
        <div key={key} className="flex flex-col gap-1.5">
          <Label htmlFor={key}>{label}</Label>
          <Input
            id={key}
            name={key}
            type="url"
            defaultValue={settings[key] ?? ""}
            placeholder={placeholder}
          />
        </div>
      ))}

      <Button type="submit" disabled={pending} className="self-start mt-2">
        {pending ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}
