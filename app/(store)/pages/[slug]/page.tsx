import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicPageBySlug } from "@/features/pages/service";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublicPageBySlug(slug);
  if (!page) return {};
  return {
    title:       page.seo_title       || page.title,
    description: page.seo_description || undefined,
  };
}

export default async function StorePage({ params }: Props) {
  const { slug } = await params;
  const page = await getPublicPageBySlug(slug);
  if (!page) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-black uppercase tracking-tight">{page.title}</h1>
      {page.content ? (
        <div
          className="page-content text-zinc-600 dark:text-zinc-400"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      ) : (
        <p className="text-muted-foreground text-sm">No content yet.</p>
      )}
    </div>
  );
}
