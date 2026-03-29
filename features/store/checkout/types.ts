export type ShippingAddress = {
  first_name:  string;
  last_name:   string;
  address1:    string;
  address2:    string;
  city:        string;
  state:       string;
  postal_code: string;
  country:     string;
  phone:       string;
};

export type CheckoutSession = {
  clientSecret:    string;
  publishableKey:  string;
  subtotal:        number; // dollars
  amountCents:     number;
};
