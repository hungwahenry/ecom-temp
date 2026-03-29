import { notFound } from "next/navigation";
import { PageForm } from "@/features/pages/components/page-form";
import { getPageById } from "@/features/pages/service";

type Props = { params: Promise<{ id: string }> };

export default async function EditPagePage({ params }: Props) {
  const { id } = await params;
  const result = await getPageById(id);
  if (!result.success) notFound();

  return <PageForm page={result.data} />;
}
