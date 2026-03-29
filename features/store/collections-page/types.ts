import type { Collection } from "@/features/collections/types";

export type PublicCollection = Pick<
  Collection,
  "id" | "name" | "slug" | "description" | "image_path" | "position"
>;
