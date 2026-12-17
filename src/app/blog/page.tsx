import type { Metadata } from "next";
import BlogListing, { pageNumber } from "@/components/BlogListing";

export const metadata: Metadata = {
  title: "Blog: Vastu, Astrology & Numerology Articles",
  description:
    "Practical articles by Aacharya Saanvi Gupta on Vastu Shastra, Vedic astrology, numerology and Hindu festivals.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  const page = pageNumber((await searchParams).page);
  return (
    <BlogListing
      eyebrow="From the blog"
      title="Insights"
      highlight="& guides"
      sub="Practical articles by Saanvi on Vastu, astrology, numerology and the festivals that shape the year."
      crumbs={[{ label: "Blog" }]}
      basePath="/blog"
      page={page}
    />
  );
}
