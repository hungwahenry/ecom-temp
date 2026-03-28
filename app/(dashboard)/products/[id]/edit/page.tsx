import { notFound } from "next/navigation";
import { getProductById } from "@/features/products/service";
import { getCollections } from "@/features/collections/service";
import { ProductForm } from "@/features/products/components/product-form";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;

  const [productResult, collectionsResult] = await Promise.all([
    getProductById(id),
    getCollections(),
  ]);

  if (!productResult.success) notFound();

  const collections = collectionsResult.success
    ? collectionsResult.data.filter((c) => c.is_active)
    : [];

  return <ProductForm product={productResult.data} collections={collections} />;
}
