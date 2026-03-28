import { notFound } from "next/navigation";
import { getCollectionById } from "@/features/collections/service";
import { CollectionForm } from "@/features/collections/components/collection-form";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditCollectionPage({ params }: Props) {
  const { id } = await params;
  const result = await getCollectionById(id);

  if (!result.success) notFound();

  return <CollectionForm collection={result.data} />;
}
