export type OrderStatus =
  | "pending" | "confirmed" | "processing"
  | "shipped" | "delivered" | "cancelled" | "refunded";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type AdminOrderRow = {
  id:             string;
  order_number:   string;
  status:         OrderStatus;
  payment_status: PaymentStatus;
  total:          number;
  created_at:     string;
  customer: {
    first_name: string | null;
    last_name:  string | null;
    email:      string;
  } | null;
};

export type AdminOrderItem = {
  id:           string;
  product_name: string;
  product_sku:  string | null;
  price:        number;
  quantity:     number;
  subtotal:     number;
};

export type AdminOrderDetail = {
  id:                      string;
  order_number:            string;
  status:                  OrderStatus;
  payment_status:          PaymentStatus;
  stripe_payment_intent_id: string | null;
  subtotal:                number;
  shipping_total:          number;
  tax_total:               number;
  total:                   number;
  notes:                   string | null;
  created_at:              string;
  updated_at:              string;
  shipping_first_name:     string;
  shipping_last_name:      string;
  shipping_address1:       string;
  shipping_address2:       string | null;
  shipping_city:           string;
  shipping_state:          string | null;
  shipping_postal_code:    string;
  shipping_country:        string;
  shipping_phone:          string | null;
  customer: {
    id:         string;
    first_name: string | null;
    last_name:  string | null;
    email:      string;
    phone:      string | null;
  } | null;
  items: AdminOrderItem[];
};
