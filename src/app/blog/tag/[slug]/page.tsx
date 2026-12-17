import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListing, { pageNumber } from "@/components/BlogListing";
import { getTerm } from "@/lib/blog";

export async function generateMetadata({
  params,
}: PageProps<"/blog/tag/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const term = await getTerm("tag", slug);
  if (!term) return { title: "Tag not found" };
  return {
    title: `${term.name}: Articles`,
    description: `Articles by Aacharya Saanvi Gupta tagged ${term.name}.`,
    alternates: { canonical: `/blog/tag/${term.slug}` },
  };
}

export default async function BlogTagPage({
  params,
  searchParams,
}: PageProps<"/blog/tag/[slug]">) {
  const { slug } = await params;
  const term = await getTerm("tag", slug);
  if (!term) notFound();
  return (
    <BlogListing
      eyebrow="Tagged"
      title={term.name}
      sub={`Articles by Saanvi tagged “${term.name}”.`}
      crumbs={[{ label: "Blog", href: "/blog" }, { label: term.name }]}
      basePath={`/blog/tag/${term.slug}`}
      page={pageNumber((await searchParams).page)}
      tag={term.id}
    />
  );
}
