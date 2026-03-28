import { getCollections } from "@/features/collections/service";
import { ProductForm } from "@/features/products/components/product-form";

export default async function NewProductPage() {
  const result = await getCollections();
  const collections = result.success ? result.data.filter((c) => c.is_active) : [];

  return <ProductForm collections={collections} />;
}
