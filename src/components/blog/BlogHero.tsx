import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import BronzeWheel from "@/components/landing/BronzeWheel";
import { type BlogPost } from "@/lib/blog";

const FALLBACK_BLOG_IMAGE =
  "/images/blog/2026/04/Vastu-Tips-for-Home-noida-1024x1024.jpg";

/**
 * Dark hero for the blog listings: original blog left-side content
 * (breadcrumbs, eyebrow, display + script heading, subtitle, stats)
 * paired with a full-bleed masked blog image on the right (MediaHero style).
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
  const heroImage = featured?.image ?? FALLBACK_BLOG_IMAGE;

  return (
    <section className="parchment-sky deep relative flex flex-col overflow-hidden text-cream">
      <BronzeWheel
        className="pointer-events-none absolute -left-56 -top-40 h-[560px] w-[560px] opacity-25"
        stroke="#e3c9a6"
        glyph="#e3c9a6"
      />

      {/* full-bleed masked blog image (desktop, MediaHero style) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[54%] lg:block"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 40%), linear-gradient(0deg, transparent 0%, black 22%)",
          maskComposite: "intersect",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 40%), linear-gradient(0deg, transparent 0%, black 22%)",
          WebkitMaskComposite: "source-in",
        }}
      >
        <Image
          src={heroImage}
          alt={featured?.title ?? "Astrology, Vastu & Numerology Journal"}
          fill
          priority
          sizes="54vw"
          className="object-cover object-[50%_20%] opacity-85"
        />
      </div>
      <div className="pointer-events-none absolute -left-40 top-20 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(194,98,42,0.25),transparent)]" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-16 pt-32 sm:px-6 sm:pt-36 lg:pb-24 lg:pt-40">
        <Reveal className="max-w-xl">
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

          <h1 className="mt-6 flex flex-wrap items-baseline gap-x-3 font-display text-4xl uppercase leading-[1.05] text-cream sm:text-5xl lg:text-[3.6rem]">
            <span>{title}</span>
            {highlight && (
              <span className="font-script text-[1.25em] normal-case leading-[0.95] text-latte">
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
      </div>

      {/* blog image (mobile / tablet) */}
      <div className="relative mx-5 mb-12 aspect-[16/10] overflow-hidden rounded-3xl border border-latte/20 sm:mx-auto sm:w-[480px] lg:hidden">
        <Image
          src={heroImage}
          alt={featured?.title ?? "Astrology, Vastu & Numerology Journal"}
          fill
          sizes="(min-width: 640px) 480px, 90vw"
          className="object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>
    </section>
  );
}
