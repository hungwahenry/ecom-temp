"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { updateProfileAction } from "../actions";
import type { Profile } from "../../types";

export function EditProfileForm({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const result = await updateProfileAction(new FormData(e.currentTarget));
    setPending(false);
    if (!result.success) {
      toast.error(result.error ?? "Failed to update profile.");
      return;
    }
    toast.success("Profile updated.");
    setOpen(false);
  }

  return (
    <>
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Personal Information</CardTitle>
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>Edit</Button>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
            {[
              { label: "First name", value: profile.first_name },
              { label: "Last name",  value: profile.last_name  },
              { label: "Email",      value: profile.email      },
              { label: "Phone",      value: profile.phone      },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
                <p className="mt-1 font-medium">{value ?? "—"}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="first_name">First name</Label>
                <Input id="first_name" name="first_name" required defaultValue={profile.first_name ?? ""} />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="last_name">Last name</Label>
                <Input id="last_name" name="last_name" required defaultValue={profile.last_name ?? ""} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" defaultValue={profile.phone ?? ""} />
            </div>
            <p className="text-xs text-muted-foreground">Email address cannot be changed here.</p>
            <div className="flex gap-2 pt-2">
              <Button type="submit" disabled={pending} className="flex-1">
                {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={pending}>
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
