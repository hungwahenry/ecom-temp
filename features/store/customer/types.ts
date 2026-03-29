export type Profile = {
  id:         string;
  email:      string;
  first_name: string | null;
  last_name:  string | null;
  phone:      string | null;
  role:       "admin" | "customer";
  created_at: string;
  updated_at: string;
};

export type Address = {
  id:          string;
  user_id:     string;
  label:       string | null;
  first_name:  string;
  last_name:   string;
  address1:    string;
  address2:    string | null;
  city:        string;
  state:       string | null;
  postal_code: string;
  country:     string;
  phone:       string | null;
  is_default:  boolean;
  created_at:  string;
  updated_at:  string;
};
