import { getProfile } from "@/features/store/customer/profile/service";
import { getAddresses } from "@/features/store/customer/addresses/service";
import { AddressManager } from "@/features/store/customer/addresses/components/address-manager";

export default async function AddressesPage() {
  const profile = await getProfile();
  const addresses = profile ? await getAddresses(profile.id) : [];

  return <AddressManager addresses={addresses} />;
}
