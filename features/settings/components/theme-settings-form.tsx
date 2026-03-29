"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { saveThemeSettingsAction } from "../actions";
import type { ThemeSettings } from "../types";

const FONTS = [
  { value: "inter",    label: "Inter (default)" },
  { value: "geist",   label: "Geist" },
  { value: "manrope", label: "Manrope" },
  { value: "outfit",  label: "Outfit" },
  { value: "playfair", label: "Playfair Display" },
];

const RADIUS = [
  { value: "none",    label: "Sharp — no rounding" },
  { value: "sm",      label: "Subtle — small radius" },
  { value: "rounded", label: "Rounded (default)" },
  { value: "full",    label: "Pill — fully rounded" },
];

const DARK_MODES = [
  { value: "system", label: "Follow system" },
  { value: "light",  label: "Always light" },
  { value: "dark",   label: "Always dark" },
];

export function ThemeSettingsForm({ settings }: { settings: ThemeSettings }) {
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await saveThemeSettingsAction(fd);
      if (result.success) toast.success("Theme settings saved.");
      else toast.error(result.error ?? "Save failed.");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="theme_font">Font Family</Label>
        <Select name="theme_font" defaultValue={settings.theme_font}>
          <SelectTrigger id="theme_font">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FONTS.map((f) => (
              <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">Apply the chosen font in your global CSS / layout to take effect.</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="theme_border_radius">Border Radius</Label>
        <Select name="theme_border_radius" defaultValue={settings.theme_border_radius}>
          <SelectTrigger id="theme_border_radius">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {RADIUS.map((r) => (
              <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="theme_dark_mode">Dark Mode</Label>
        <Select name="theme_dark_mode" defaultValue={settings.theme_dark_mode}>
          <SelectTrigger id="theme_dark_mode">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DARK_MODES.map((d) => (
              <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save Changes"}
      </Button>
    </form>
  );
}
