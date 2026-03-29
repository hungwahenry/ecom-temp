"use server";

import { revalidatePath } from "next/cache";
import { getProfile } from "../profile/service";
import { upsertAddress, deleteAddress } from "./service";

function parseAddressForm(formData: FormData) {
  return {
    label:       (formData.get("label") as string).trim() || null,
    first_name:  (formData.get("first_name") as string).trim(),
    last_name:   (formData.get("last_name") as string).trim(),
    address1:    (formData.get("address1") as string).trim(),
    address2:    (formData.get("address2") as string).trim() || null,
    city:        (formData.get("city") as string).trim(),
    state:       (formData.get("state") as string).trim() || null,
    postal_code: (formData.get("postal_code") as string).trim(),
    country:     (formData.get("country") as string).trim() || "US",
    phone:       (formData.get("phone") as string).trim() || null,
    is_default:  formData.get("is_default") === "true",
  };
}

export async function addAddressAction(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const profile = await getProfile();
  if (!profile) return { success: false, error: "Not authenticated." };

  const input = parseAddressForm(formData);
  if (!input.first_name || !input.last_name || !input.address1 || !input.city || !input.postal_code) {
    return { success: false, error: "Please fill in all required fields." };
  }

  const result = await upsertAddress(profile.id, input);
  if (!result.success) return result;

  revalidatePath("/account/addresses");
  return { success: true };
}

export async function updateAddressAction(
  id: string,
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const profile = await getProfile();
  if (!profile) return { success: false, error: "Not authenticated." };

  const input = parseAddressForm(formData);
  if (!input.first_name || !input.last_name || !input.address1 || !input.city || !input.postal_code) {
    return { success: false, error: "Please fill in all required fields." };
  }

  const result = await upsertAddress(profile.id, input, id);
  if (!result.success) return result;

  revalidatePath("/account/addresses");
  return { success: true };
}

export async function deleteAddressAction(
  id: string,
): Promise<{ success: boolean; error?: string }> {
  const profile = await getProfile();
  if (!profile) return { success: false, error: "Not authenticated." };

  const result = await deleteAddress(id);
  if (!result.success) return result;

  revalidatePath("/account/addresses");
  return { success: true };
}
