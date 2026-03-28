export type ProductStatus = "draft" | "active" | "archived";

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: ProductStatus;
  tags: string[];
  price: number;
  compare_at_price: number | null;
  sku: string | null;
  quantity: number;
  low_stock_threshold: number;
  track_inventory: boolean;
  allow_overselling: boolean;
  collection_id: string | null;
  weight: number | null;
  weight_unit: "kg" | "lb";
  length: number | null;
  width: number | null;
  height: number | null;
  dimensions_unit: "cm" | "in";
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  path: string;
  alt: string | null;
  position: number;
  created_at: string;
};

export type ProductFull = Product & {
  images: ProductImage[];
};

export type ProductInsert = Omit<Product, "id" | "created_at" | "updated_at"> & {
  id?: string;
};
export type ProductUpdate = Partial<ProductInsert>;

export type ProductResult =
  | { success: true; data: Product }
  | { success: false; error: string };

export type ProductFullResult =
  | { success: true; data: ProductFull }
  | { success: false; error: string };

export type ProductsResult =
  | { success: true; data: (Product & { images: ProductImage[] })[] }
  | { success: false; error: string };
