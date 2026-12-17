import type { MetadataRoute } from "next";
import { serviceHref, services, site } from "@/lib/site";
import { getAllPostSlugs, getCategories } from "@/lib/blog";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "",
    "/about",
    "/privacy-policy",
    "/terms-and-conditions",
    "/contact",
    "/vastu-coaching",
    "/media",
    "/achievements",
    "/blog",
    ...services.map(serviceHref),
  ];
  const [posts, categories] = await Promise.all([
    getAllPostSlugs(),
    getCategories(),
  ]);

  return [
    ...routes.map((r) => ({
      url: `${site.url}${r}`,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.8,
    })),
    ...categories.map((c) => ({
      url: `${site.url}/blog/category/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.modified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
