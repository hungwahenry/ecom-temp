import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const productSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(255)
    .regex(slugRegex, "Slug must be lowercase letters, numbers and hyphens only"),
  description: z.string().max(5000).optional().nullable(),
  status: z.enum(["draft", "active", "archived"]).default("draft"),
  tags: z.array(z.string()).default([]),

  // Pricing
  price: z.coerce.number().min(0, "Price must be 0 or greater"),
  compare_at_price: z.coerce.number().min(0).optional().nullable(),

  // Inventory
  sku: z.string().max(100).optional().nullable(),
  quantity: z.coerce.number().int().min(0).default(0),
  low_stock_threshold: z.coerce.number().int().min(0).default(5),
  track_inventory: z.boolean().default(true),
  allow_overselling: z.boolean().default(false),

  // Organisation
  collection_id: z.string().uuid().optional().nullable(),

  // Shipping
  weight: z.coerce.number().positive().optional().nullable(),
  weight_unit: z.enum(["kg", "lb"]).default("kg"),
  length: z.coerce.number().positive().optional().nullable(),
  width: z.coerce.number().positive().optional().nullable(),
  height: z.coerce.number().positive().optional().nullable(),
  dimensions_unit: z.enum(["cm", "in"]).default("cm"),

  // SEO
  seo_title: z.string().max(70).optional().nullable(),
  seo_description: z.string().max(160).optional().nullable(),
});

export type ProductSchema = z.infer<typeof productSchema>;
