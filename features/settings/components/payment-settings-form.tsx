"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { savePaymentSettingsAction } from "../actions";
import type { PaymentSettings } from "../types";

type Props = { settings: PaymentSettings };

function SecretInput({ name, defaultValue, placeholder }: {
  name: string;
  defaultValue: string | null;
  placeholder: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input
        name={name}
        type={visible ? "text" : "password"}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        className="pr-10 font-mono text-sm"
        autoComplete="off"
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="text-muted-foreground hover:text-foreground absolute right-3 top-1/2 -translate-y-1/2"
        tabIndex={-1}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export function PaymentSettingsForm({ settings }: Props) {
  const [isPending, setIsPending] = useState(false);
  const [enabled, setEnabled] = useState(settings.stripe_enabled);
  const [mode, setMode] = useState<"test" | "live">(settings.stripe_mode);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    formData.set("stripe_enabled", String(enabled));
    formData.set("stripe_mode", mode);

    if (enabled) {
      const pub     = (formData.get("stripe_publishable_key") as string).trim();
      const secret  = (formData.get("stripe_secret_key") as string).trim();
      const webhook = (formData.get("stripe_webhook_secret") as string).trim();

      if (!pub || !secret) {
        toast.error("Publishable key and secret key are required when payments are enabled.");
        return;
      }
    }

    setIsPending(true);
    const result = await savePaymentSettingsAction(formData);

    if (!result.success) {
      toast.error(result.error ?? "Failed to save settings");
    } else {
      toast.success("Payment settings saved");
    }

    setIsPending(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Enable / disable Stripe */}
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium">Enable Stripe payments</p>
          <p className="text-muted-foreground text-sm">
            Accept card payments through Stripe.
          </p>
        </div>
        <Switch checked={enabled} onCheckedChange={setEnabled} />
      </div>

      {enabled && (
        <>
          <Separator />

          {/* Mode */}
          <div className="flex flex-col gap-1.5">
            <Label>Mode</Label>
            <Select value={mode} onValueChange={(v) => setMode(v as "test" | "live")}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="test">Test</SelectItem>
                <SelectItem value="live">Live</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-muted-foreground text-xs">
              Use test mode while developing. Switch to live when ready for real payments.
            </p>
          </div>

          <Separator />

          {/* Keys */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-medium">
              API keys —{" "}
              <span className="text-muted-foreground font-normal">
                {mode === "test" ? "test mode" : "live mode"}
              </span>
            </h3>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="stripe_publishable_key">Publishable key</Label>
              <Input
                id="stripe_publishable_key"
                name="stripe_publishable_key"
                defaultValue={settings.stripe_publishable_key ?? ""}
                placeholder={mode === "test" ? "pk_test_…" : "pk_live_…"}
                className="font-mono text-sm"
                autoComplete="off"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="stripe_secret_key">Secret key</Label>
              <SecretInput
                name="stripe_secret_key"
                defaultValue={settings.stripe_secret_key}
                placeholder={mode === "test" ? "sk_test_…" : "sk_live_…"}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="stripe_webhook_secret">Webhook signing secret <span className="text-muted-foreground font-normal">(optional)</span></Label>
              <SecretInput
                name="stripe_webhook_secret"
                defaultValue={settings.stripe_webhook_secret}
                placeholder="whsec_…"
              />
              <p className="text-muted-foreground text-xs">
                Found in your Stripe Dashboard under Webhooks.
              </p>
            </div>
          </div>
        </>
      )}

      <div className="pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save changes
        </Button>
      </div>
    </form>
  );
}
