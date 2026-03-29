export type CustomerRow = {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  role: "admin" | "customer";
  created_at: string;
  order_count: number;
};

export type CustomerAddress = {
  id: string;
  label: string | null;
  first_name: string;
  last_name: string;
  address1: string;
  address2: string | null;
  city: string;
  state: string | null;
  postal_code: string;
  country: string;
  is_default: boolean;
};

export type CustomerOrder = {
  id: string;
  order_number: string;
  status: string;
  payment_status: string;
  total: number;
  created_at: string;
};

export type CustomerDetail = {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  role: "admin" | "customer";
  created_at: string;
  updated_at: string;
  addresses: CustomerAddress[];
  orders: CustomerOrder[];
  total_spent: number;
};
