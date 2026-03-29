import type { PublicProduct } from "@/features/store/products-page/types";

export type CartItem = {
  id:         string;
  cart_id:    string;
  product_id: string;
  quantity:   number;
  created_at: string;
  updated_at: string;
  product:    PublicProduct;
};

export type Cart = {
  id:         string;
  user_id:    string | null;
  session_id: string | null;
  items:      CartItem[];
  created_at: string;
  updated_at: string;
};
