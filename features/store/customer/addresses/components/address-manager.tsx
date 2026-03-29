"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { addAddressAction, updateAddressAction, deleteAddressAction } from "../actions";
import { AddressForm } from "./address-form";
import type { Address } from "../../types";

export function AddressManager({ addresses }: { addresses: Address[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [formOpen, setFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [deletingAddress, setDeletingAddress] = useState<Address | null>(null);

  function openAdd() {
    setEditingAddress(null);
    setFormOpen(true);
  }

  function openEdit(address: Address) {
    setEditingAddress(address);
    setFormOpen(true);
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = editingAddress
        ? await updateAddressAction(editingAddress.id, formData)
        : await addAddressAction(formData);

      if (!result.success) {
        toast.error(result.error ?? "Something went wrong.");
        return;
      }

      toast.success(editingAddress ? "Address updated." : "Address added.");
      setFormOpen(false);
      router.refresh();
    });
  }

  function handleDelete() {
    if (!deletingAddress) return;
    startTransition(async () => {
      const result = await deleteAddressAction(deletingAddress.id);
      if (!result.success) {
        toast.error(result.error ?? "Failed to delete address.");
        return;
      }
      toast.success("Address removed.");
      setDeletingAddress(null);
      router.refresh();
    });
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-widest">Saved Addresses</h3>
          <Button size="sm" onClick={openAdd}>
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add New
          </Button>
        </div>

        {addresses.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center py-16 text-center">
              <p className="text-sm text-muted-foreground">No addresses saved yet.</p>
              <Button variant="link" className="mt-1" onClick={openAdd}>
                Add your first address
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {addresses.map((address) => (
              <Card key={address.id}>
                <CardContent className="flex flex-col gap-3 pt-5">
                  {/* Label + default */}
                  <div className="flex items-center gap-2">
                    {address.label && (
                      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        {address.label}
                      </span>
                    )}
                    {address.is_default && (
                      <Badge variant="default" className="gap-1">
                        <Star className="h-2.5 w-2.5" />
                        Default
                      </Badge>
                    )}
                  </div>

                  {/* Address */}
                  <div className="text-sm">
                    <p className="font-semibold">{address.first_name} {address.last_name}</p>
                    <p className="text-muted-foreground">{address.address1}</p>
                    {address.address2 && <p className="text-muted-foreground">{address.address2}</p>}
                    <p className="text-muted-foreground">
                      {address.city}{address.state ? `, ${address.state}` : ""} {address.postal_code}
                    </p>
                    <p className="text-muted-foreground">{address.country}</p>
                    {address.phone && <p className="mt-1 text-muted-foreground">{address.phone}</p>}
                  </div>

                  <Separator />

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEdit(address)}>
                      <Pencil className="mr-1.5 h-3.5 w-3.5" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setDeletingAddress(address)}
                      className="text-destructive hover:text-destructive">
                      <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingAddress ? "Edit Address" : "New Address"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="pt-2">
            <AddressForm
              address={editingAddress ?? undefined}
              pending={isPending}
              onCancel={() => setFormOpen(false)}
            />
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deletingAddress} onOpenChange={(o) => !o && setDeletingAddress(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete address?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletingAddress?.address1}, {deletingAddress?.city} will be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={isPending}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
