export type SettingKey =
  | "stripe_enabled"
  | "stripe_mode"
  | "stripe_publishable_key"
  | "stripe_secret_key"
  | "stripe_webhook_secret";

export type Setting = {
  key: SettingKey;
  value: string | null;
  updated_at: string;
};

export type SettingsMap = Partial<Record<SettingKey, string | null>>;

export type PaymentSettings = {
  stripe_enabled: boolean;
  stripe_mode: "test" | "live";
  stripe_publishable_key: string | null;
  stripe_secret_key: string | null;
  stripe_webhook_secret: string | null;
};
