"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Address } from "../../types";

interface Props {
  address?: Address;
  pending: boolean;
  onCancel: () => void;
}

export function AddressForm({ address, pending, onCancel }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {/* Label */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="label">Label <span className="text-zinc-400 dark:text-zinc-500">(optional)</span></Label>
        <Input id="label" name="label" placeholder="e.g. Home, Work" defaultValue={address?.label ?? ""} />
      </div>

      {/* Name row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="first_name">First name</Label>
          <Input id="first_name" name="first_name" required defaultValue={address?.first_name ?? ""} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="last_name">Last name</Label>
          <Input id="last_name" name="last_name" required defaultValue={address?.last_name ?? ""} />
        </div>
      </div>

      {/* Address */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="address1">Address</Label>
        <Input id="address1" name="address1" placeholder="Street address" required defaultValue={address?.address1 ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="address2">Apt, suite, etc. <span className="text-zinc-400 dark:text-zinc-500">(optional)</span></Label>
        <Input id="address2" name="address2" placeholder="Apartment, suite, unit" defaultValue={address?.address2 ?? ""} />
      </div>

      {/* City / State / Postal */}
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-3 flex flex-col gap-1.5 sm:col-span-1">
          <Label htmlFor="city">City</Label>
          <Input id="city" name="city" required defaultValue={address?.city ?? ""} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="state">State</Label>
          <Input id="state" name="state" placeholder="NY" defaultValue={address?.state ?? ""} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="postal_code">Postal code</Label>
          <Input id="postal_code" name="postal_code" required defaultValue={address?.postal_code ?? ""} />
        </div>
      </div>

      {/* Country / Phone */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="country">Country</Label>
          <Input id="country" name="country" defaultValue={address?.country ?? "US"} />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Phone <span className="text-zinc-400 dark:text-zinc-500">(optional)</span></Label>
          <Input id="phone" name="phone" type="tel" defaultValue={address?.phone ?? ""} />
        </div>
      </div>

      {/* Default */}
      <label className="flex cursor-pointer items-center gap-2.5">
        <input
          type="checkbox"
          name="is_default"
          value="true"
          defaultChecked={address?.is_default ?? false}
          className="h-4 w-4 rounded border-zinc-300 accent-black dark:border-zinc-600"
        />
        <span className="text-sm font-medium">Set as default address</span>
      </label>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <Button type="submit" disabled={pending} className="flex-1">
          {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {address ? "Save Changes" : "Add Address"}
        </Button>
        <Button type="button" variant="outline" className="flex-1" onClick={onCancel} disabled={pending}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
