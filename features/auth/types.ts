export type LoginCredentials = {
  email: string;
  password: string;
};

export type AuthResult =
  | { success: true }
  | { success: false; error: string };
