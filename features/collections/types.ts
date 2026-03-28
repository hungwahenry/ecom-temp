export type Collection = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_path: string | null;
  position: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type CollectionInsert = Omit<Collection, "id" | "created_at" | "updated_at"> & {
  id?: string; // optional — caller can supply a pre-generated UUID (e.g. for image upload)
};
export type CollectionUpdate = Partial<CollectionInsert>;

export type CollectionResult =
  | { success: true; data: Collection }
  | { success: false; error: string };

export type CollectionsResult =
  | { success: true; data: Collection[] }
  | { success: false; error: string };
