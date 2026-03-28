import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const collectionSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(255, "Name must be 255 characters or fewer"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(255, "Slug must be 255 characters or fewer")
    .regex(slugRegex, "Slug must be lowercase letters, numbers and hyphens only"),
  description: z
    .string()
    .max(2000, "Description must be 2000 characters or fewer")
    .optional()
    .nullable(),
  image_path: z.string().optional().nullable(),
  position: z.coerce.number().int().min(0).default(0),
  is_active: z.boolean().default(true),
});

export type CollectionSchema = z.infer<typeof collectionSchema>;
