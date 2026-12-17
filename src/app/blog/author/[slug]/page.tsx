import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogListing, { pageNumber } from "@/components/BlogListing";

/** The blog has one author, so her archive lists every post. */
const AUTHOR_SLUG = "saanvigupta-astro";

export const metadata: Metadata = {
  title: "Articles by Aacharya Saanvi Gupta",
  description:
    "Every article by Aacharya Saanvi Gupta on Vastu, astrology, numerology and festivals.",
  alternates: { canonical: `/blog/author/${AUTHOR_SLUG}` },
};

export default async function BlogAuthorPage({
  params,
  searchParams,
}: PageProps<"/blog/author/[slug]">) {
  const { slug } = await params;
  if (slug !== AUTHOR_SLUG) notFound();
  return (
    <BlogListing
      eyebrow="Author"
      title="Aacharya"
      highlight="Saanvi Gupta"
      sub="Astrologer, Vastu consultant and numerologist with 20+ years of practice. Every article she has written, newest first."
      crumbs={[{ label: "Blog", href: "/blog" }, { label: "Saanvi Gupta" }]}
      basePath={`/blog/author/${AUTHOR_SLUG}`}
      page={pageNumber((await searchParams).page)}
    />
  );
}
