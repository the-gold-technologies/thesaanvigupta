import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import BlogCard from "@/components/BlogCard";
import BlogHero from "@/components/blog/BlogHero";
import BlogCommunity from "@/components/blog/BlogCommunity";
import { getCategories, getPosts } from "@/lib/blog";

export const PER_PAGE = 12;

/** Reads `?page=` as a positive whole number (1 when absent or invalid). */
export function pageNumber(value: string | string[] | undefined) {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

/**
 * The one template behind /blog and its category, tag and author archives:
 * a filter row of categories, a grid of posts from WordPress and pagination.
 */
export default async function BlogListing({
  eyebrow,
  title,
  highlight,
  sub,
  crumbs,
  basePath,
  page,
  category,
  tag,
  activeCategory,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  sub: string;
  crumbs: { label: string; href?: string }[];
  /** Path the pagination links build on, e.g. "/blog/category/numerology". */
  basePath: string;
  page: number;
  category?: number;
  tag?: number;
  /** Slug of the category to mark as selected in the filter row. */
  activeCategory?: string;
}) {
  // Page 1 carries one extra post: the newest leads in the hero and the
  // grid below it still gets a full PER_PAGE. Later pages hold PER_PAGE each.
  const first = PER_PAGE + 1;
  const offset = page === 1 ? 0 : first + (page - 2) * PER_PAGE;
  const [{ posts, total }, categories] = await Promise.all([
    getPosts({ offset, limit: page === 1 ? first : PER_PAGE, category, tag }),
    getCategories(),
  ]);
  // past the last page: 404 rather than an empty grid
  if (page > 1 && posts.length === 0) notFound();

  const totalPages =
    total <= first ? 1 : 1 + Math.ceil((total - first) / PER_PAGE);
  const href = (n: number) => (n === 1 ? basePath : `${basePath}?page=${n}`);

  // a short list (a small tag, say) reads better as a plain grid
  const featured = page === 1 && posts.length > 4 ? posts[0] : undefined;
  const grid = featured ? posts.slice(1) : posts;
  const stats = [
    { value: String(total), label: total === 1 ? "Article" : "Articles" },
    {
      value: String(categories.length),
      label: categories.length === 1 ? "Topic" : "Topics",
    },
    { value: "20+", label: "Years of practice" },
  ].filter((s) => s.value !== "0");

  return (
    <div className="bg-cream text-cocoa">
      <BlogHero
        eyebrow={eyebrow}
        title={title}
        highlight={highlight}
        sub={sub}
        crumbs={crumbs}
        stats={stats}
        featured={featured}
      />

      <section className="paper relative py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          {categories.length > 0 && (
            <Reveal>
              <nav
                aria-label="Blog categories"
                className="flex flex-wrap gap-2"
              >
                <Chip href="/blog" active={!activeCategory && !tag}>
                  All articles
                </Chip>
                {categories.map((c) => (
                  <Chip
                    key={c.id}
                    href={`/blog/category/${c.slug}`}
                    active={activeCategory === c.slug}
                  >
                    {c.name}
                    <span className="ml-1.5 opacity-60">{c.count}</span>
                  </Chip>
                ))}
              </nav>
            </Reveal>
          )}

          {posts.length === 0 ? (
            <p className="mt-16 text-center text-cocoa/70">
              No articles to show right now. Please check back soon.
            </p>
          ) : (
            <>
              <p className="mt-10 text-sm text-cocoa/60">
                {total} {total === 1 ? "article" : "articles"}
                {totalPages > 1 && ` · Page ${page} of ${totalPages}`}
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {grid.map((p, i) => (
                  <Reveal
                    key={p.id}
                    delay={Math.min(i % 3, 2) * 0.08}
                    className="h-full"
                  >
                    <BlogCard post={p} />
                  </Reveal>
                ))}
              </div>
            </>
          )}

          {totalPages > 1 && (
            <Pagination page={page} totalPages={totalPages} href={href} />
          )}
        </div>
      </section>

      <BlogCommunity />
    </div>
  );
}

function Chip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition ${
        active
          ? "border-umber bg-umber text-cream"
          : "border-bronze/25 bg-white/70 text-mocha hover:border-bronze/50 hover:bg-white"
      }`}
    >
      {children}
    </Link>
  );
}

/** Page numbers with the first, last and two either side of the current one. */
function Pagination({
  page,
  totalPages,
  href,
}: {
  page: number;
  totalPages: number;
  href: (n: number) => string;
}) {
  const shown = [
    ...new Set([1, page - 2, page - 1, page, page + 1, page + 2, totalPages]),
  ]
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);

  const base =
    "grid h-11 min-w-11 place-items-center rounded-full border px-3 text-sm font-semibold transition";
  const idle =
    "border-bronze/25 bg-white/70 text-mocha hover:border-bronze/50 hover:bg-white";

  return (
    <nav
      aria-label="Pagination"
      className="mt-14 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 && (
        <Link
          href={href(page - 1)}
          className={`${base} ${idle}`}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </Link>
      )}
      {shown.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - shown[i - 1] > 1 && (
            <span className="px-1 text-cocoa/40">…</span>
          )}
          <Link
            href={href(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${base} ${n === page ? "border-umber bg-umber text-cream" : idle}`}
          >
            {n}
          </Link>
        </span>
      ))}
      {page < totalPages && (
        <Link
          href={href(page + 1)}
          className={`${base} ${idle}`}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </nav>
  );
}
