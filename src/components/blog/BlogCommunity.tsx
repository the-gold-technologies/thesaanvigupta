import Image from "next/image";
import { ArrowUpRight, Send } from "lucide-react";
import Reveal from "@/components/Reveal";
import BronzeWheel from "@/components/landing/BronzeWheel";
import { InstagramIcon, YouTubeIcon } from "@/components/Icons";
import { site } from "@/lib/site";

type Channel = {
  name: string;
  handle: string;
  text: string;
  cta: string;
  href: string;
  icon: React.ReactNode;
  /** Brand colour for the icon badge and button. */
  accent: string;
};

/** "Follow Saanvi" band at the end of the blog listings. */
export default function BlogCommunity() {
  const channels: Channel[] = [
    {
      name: "Instagram",
      handle: `@${site.instagramHandle}`,
      text: "Daily Vastu tips, remedies and festival guidance in short, easy posts and reels.",
      cta: "Follow",
      href: site.socials.instagram,
      icon: <InstagramIcon className="h-6 w-6" />,
      accent: "linear-gradient(135deg,#f58529,#dd2a7b 55%,#8134af)",
    },
    ...(site.socials.telegram
      ? [
          {
            name: "Telegram",
            handle: "Saanvi's channel",
            text: "New articles, muhurat dates and remedies sent straight to your phone.",
            cta: "Join channel",
            href: site.socials.telegram,
            icon: <Send className="h-6 w-6" />,
            accent: "linear-gradient(135deg,#37aee2,#1e96c8)",
          },
        ]
      : []),
    {
      name: "YouTube",
      handle: "@astrologervastuconsultants",
      text: "Long-form videos and Shorts on Vastu, numerology and astrology, explained simply.",
      cta: "Subscribe",
      href: site.socials.youtube,
      icon: <YouTubeIcon className="h-6 w-6" />,
      accent: "linear-gradient(135deg,#ff3d3d,#c4161c)",
    },
  ];

  return (
    <section className="paper px-5 pb-24 sm:px-6">
      <Reveal className="parchment-sky deep relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-umber/40 px-6 py-14 shadow-[0_40px_90px_-50px_rgba(62,54,46,0.8)] sm:px-12 sm:py-16">
        <BronzeWheel
          className="pointer-events-none absolute -right-44 -top-44 h-[520px] w-[520px] opacity-30"
          stroke="#e3c9a6"
          glyph="#e3c9a6"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[conic-gradient(from_200deg,#f58529,#dd2a7b,#8134af,#515bd4,#f58529)] p-[2px]">
                <span className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-cream">
                  <Image
                    src="/images/logo.png"
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 object-contain"
                  />
                </span>
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-latte">
                Join the community
              </p>
            </div>
            <h2 className="mt-6 font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">
              Never miss
              <span className="block font-script text-[1.35em] normal-case leading-[0.95] text-latte">
                a new insight
              </span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-cream/75">
              Follow Saanvi for daily remedies, festival dates and quick Vastu
              fixes between articles.
            </p>
          </div>

          <ul
            className={`grid gap-4 ${channels.length > 2 ? "sm:grid-cols-3 lg:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-1"}`}
          >
            {channels.map((c) => (
              <li key={c.name}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-latte/20 bg-white/5 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-latte/45 hover:bg-white/10 lg:flex-row lg:items-center"
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-[0_12px_24px_-12px_rgba(0,0,0,0.7)]"
                    style={{ background: c.accent }}
                  >
                    {c.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-lg text-cream">
                        {c.name}
                      </span>
                      <span className="truncate text-xs text-latte/80">
                        {c.handle}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-cream/65">
                      {c.text}
                    </span>
                  </span>
                  <span
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full px-5 py-2.5 text-sm font-semibold text-white transition group-hover:opacity-90 lg:self-center"
                    style={{ background: c.accent }}
                  >
                    {c.cta} <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
