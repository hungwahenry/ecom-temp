"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Address } from "@/features/store/customer/types";

export type SelectedAddress = {
  first_name: string; last_name: string; address1: string; address2: string;
  city: string; state: string; postal_code: string; country: string; phone: string;
};

export const emptyAddress: SelectedAddress = {
  first_name: "", last_name: "", address1: "", address2: "",
  city: "", state: "", postal_code: "", country: "US", phone: "",
};

interface Props {
  savedAddresses: Address[];
  selected:       SelectedAddress | null;
  onSelect:       (addr: SelectedAddress) => void;
}

export function ShippingSection({ savedAddresses, selected, onSelect }: Props) {
  const [useNew, setUseNew] = useState(savedAddresses.length === 0);

  function handleSaved(addr: Address) {
    setUseNew(false);
    onSelect({
      first_name:  addr.first_name,
      last_name:   addr.last_name,
      address1:    addr.address1,
      address2:    addr.address2 ?? "",
      city:        addr.city,
      state:       addr.state ?? "",
      postal_code: addr.postal_code,
      country:     addr.country,
      phone:       addr.phone ?? "",
    });
  }

  function patch(field: keyof SelectedAddress, value: string) {
    onSelect({ ...(selected ?? emptyAddress), [field]: value });
  }

  return (
    <div className="flex flex-col gap-4">
      {savedAddresses.length > 0 && (
        <div className="flex flex-col gap-2">
          {savedAddresses.map((addr) => {
            const isSelected =
              !useNew &&
              selected?.address1 === addr.address1 &&
              selected?.postal_code === addr.postal_code;
            return (
              <label
                key={addr.id}
                className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${isSelected ? "border-foreground bg-secondary/30" : "border-border hover:border-foreground/30"}`}
              >
                <input
                  type="radio"
                  name="saved_address"
                  className="mt-0.5"
                  checked={isSelected}
                  onChange={() => handleSaved(addr)}
                />
                <div className="flex flex-col gap-0.5 text-sm">
                  <span className="font-medium">{addr.first_name} {addr.last_name}</span>
                  <span className="text-muted-foreground">
                    {addr.address1}{addr.address2 ? `, ${addr.address2}` : ""}
                  </span>
                  <span className="text-muted-foreground">
                    {[addr.city, addr.state, addr.postal_code].filter(Boolean).join(", ")} · {addr.country}
                  </span>
                </div>
              </label>
            );
          })}
          <label
            className={`flex cursor-pointer items-center gap-3 rounded-md border p-4 transition-colors ${useNew ? "border-foreground bg-secondary/30" : "border-border hover:border-foreground/30"}`}
          >
            <input
              type="radio"
              name="saved_address"
              checked={useNew}
              onChange={() => { setUseNew(true); onSelect(emptyAddress); }}
            />
            <span className="text-sm font-medium">Use a different address</span>
          </label>
        </div>
      )}

      {useNew && (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="first_name">First name</Label>
              <Input id="first_name" required defaultValue={selected?.first_name} onChange={(e) => patch("first_name", e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="last_name">Last name</Label>
              <Input id="last_name" required defaultValue={selected?.last_name} onChange={(e) => patch("last_name", e.target.value)} />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="address1">Address</Label>
            <Input id="address1" required placeholder="Street address" defaultValue={selected?.address1} onChange={(e) => patch("address1", e.target.value)} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="address2">
              Apt, suite, etc. <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input id="address2" defaultValue={selected?.address2} onChange={(e) => patch("address2", e.target.value)} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-3 flex flex-col gap-1.5 sm:col-span-1">
              <Label htmlFor="city">City</Label>
              <Input id="city" required defaultValue={selected?.city} onChange={(e) => patch("city", e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="state">State</Label>
              <Input id="state" placeholder="NY" defaultValue={selected?.state} onChange={(e) => patch("state", e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="postal_code">Postal code</Label>
              <Input id="postal_code" required defaultValue={selected?.postal_code} onChange={(e) => patch("postal_code", e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="country">Country</Label>
              <Input id="country" defaultValue={selected?.country ?? "US"} onChange={(e) => patch("country", e.target.value)} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone">
                Phone <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Input id="phone" type="tel" defaultValue={selected?.phone} onChange={(e) => patch("phone", e.target.value)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
