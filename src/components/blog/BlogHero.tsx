import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import BronzeWheel from "@/components/landing/BronzeWheel";
import BlogCover from "@/components/blog/BlogCover";
import { formatDate, type BlogPost } from "@/lib/blog";

/**
 * Dark hero for the blog listings: title and stats on the left,
 * the newest article as a large featured card on the right.
 */
export default function BlogHero({
  eyebrow,
  title,
  highlight,
  sub,
  crumbs,
  stats,
  featured,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  sub: string;
  crumbs: { label: string; href?: string }[];
  stats: { value: string; label: string }[];
  featured?: BlogPost;
}) {
  return (
    <section className="parchment-sky deep relative overflow-hidden text-cream">
      <BronzeWheel
        className="pointer-events-none absolute -left-56 -top-40 h-[560px] w-[560px] opacity-25"
        stroke="#e3c9a6"
        glyph="#e3c9a6"
      />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(134,93,54,0.55),transparent)]" />

      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-32 sm:px-6 sm:pt-36 lg:gap-14 lg:pb-24 lg:pt-40 ${
          featured ? "lg:grid-cols-[1fr_1.05fr]" : ""
        }`}
      >
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-cream/60"
          >
            <Link href="/" className="transition hover:text-latte">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 text-latte/50" />
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-latte">
                    {c.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-latte">{c.label}</span>
                )}
              </span>
            ))}
          </nav>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-latte/30 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-latte backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
          </p>

          <h1 className="mt-6 font-display text-4xl uppercase leading-[1.05] text-cream sm:text-5xl lg:text-[3.6rem]">
            <span className="block">{title}</span>
            {highlight && (
              <span className="block font-script text-[1.3em] normal-case leading-[0.95] text-latte">
                {highlight}
              </span>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
            {sub}
          </p>

          {stats.length > 0 && (
            <dl className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-latte/20 rounded-2xl border border-latte/20 bg-white/5 py-4 backdrop-blur-sm">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse px-4 text-center sm:px-5"
                >
                  <dt className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/55">
                    {s.label}
                  </dt>
                  <dd className="font-display text-2xl text-latte sm:text-3xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>

        {featured && (
          <Reveal delay={0.12}>
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative block overflow-hidden rounded-[2rem] border border-latte/25 bg-mocha shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] transition duration-500 hover:-translate-y-1 hover:border-latte/50"
            >
              <div className="relative aspect-[4/5] w-full sm:aspect-[16/11]">
                {featured.image ? (
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <BlogCover category={featured.category} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 via-50% to-black/10" />

                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-latte px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-mocha sm:left-6 sm:top-6">
                  <Sparkles className="h-3 w-3" /> Latest article
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-cream/80">
                    {featured.category && (
                      <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
                        {featured.category}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-latte" />
                      {formatDate(featured.date)}
                    </span>
                  </div>
                  <h2 className="mt-3 line-clamp-3 font-display text-xl leading-snug text-white transition-colors group-hover:text-latte sm:text-2xl lg:text-[1.65rem]">
                    {featured.title}
                  </h2>
                  {featured.excerpt && (
                    <p className="mt-2 line-clamp-2 text-sm text-cream/75">
                      {featured.excerpt}
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-latte">
                    Read article
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
