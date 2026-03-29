import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const pageSchema = z.object({
  title:           z.string().min(1, "Title is required").max(255),
  slug:            z.string().min(1, "Slug is required").max(255)
                    .regex(slugRegex, "Slug must be lowercase letters, numbers and hyphens only"),
  content:         z.string().optional().nullable(),
  status:          z.enum(["draft", "published"]),
  seo_title:       z.string().max(255).optional().nullable(),
  seo_description: z.string().max(500).optional().nullable(),
});

export type PageSchema = z.infer<typeof pageSchema>;
