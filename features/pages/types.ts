export type PageStatus = "draft" | "published";

export type Page = {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  status: PageStatus;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
};

export type PageInsert = Omit<Page, "id" | "created_at" | "updated_at">;
export type PageUpdate = Partial<PageInsert>;

export type PageResult =
  | { success: true; data: Page }
  | { success: false; error: string };

export type PagesResult =
  | { success: true; data: Page[] }
  | { success: false; error: string };
