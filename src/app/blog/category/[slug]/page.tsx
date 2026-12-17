import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListing, { pageNumber } from "@/components/BlogListing";
import { getTerm } from "@/lib/blog";

export async function generateMetadata({
  params,
}: PageProps<"/blog/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const term = await getTerm("category", slug);
  if (!term) return { title: "Category not found" };
  return {
    title: `${term.name} Articles`,
    description: `Articles by Aacharya Saanvi Gupta in ${term.name}.`,
    alternates: { canonical: `/blog/category/${term.slug}` },
  };
}

export default async function BlogCategoryPage({
  params,
  searchParams,
}: PageProps<"/blog/category/[slug]">) {
  const { slug } = await params;
  const term = await getTerm("category", slug);
  if (!term) notFound();
  return (
    <BlogListing
      eyebrow="Blog category"
      title={term.name}
      sub={`Articles by Saanvi in ${term.name}.`}
      crumbs={[{ label: "Blog", href: "/blog" }, { label: term.name }]}
      basePath={`/blog/category/${term.slug}`}
      page={pageNumber((await searchParams).page)}
      category={term.id}
      activeCategory={term.slug}
    />
  );
}
