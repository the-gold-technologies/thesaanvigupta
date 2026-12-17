import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export type Clause = { title: string; text: string };

const clauseId = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Shared layout for the Privacy Policy and Terms & Conditions pages. */
export default function LegalPage({
  title,
  highlight,
  sub,
  eyebrow,
  Icon,
  clauses,
  related,
}: {
  title: string;
  highlight?: string;
  sub: string;
  /** Small label above the clause list, e.g. "Your data". */
  eyebrow: string;
  Icon: typeof ShieldCheck;
  clauses: Clause[];
  /** The other legal page, linked from the sidebar. */
  related: { label: string; href: string };
}) {
  const heading = highlight ? `${title} ${highlight}` : title;
  return (
    <div className="bg-cream text-cocoa">
      <PageHero
        eyebrow="Legal"
        title={title}
        highlight={highlight}
        sub={sub}
        crumbs={[{ label: heading }]}
        tone="dark"
      />

      <div className="paper relative py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[260px_1fr] lg:gap-16">
          {/* Sidebar: contents */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <nav
              aria-label="On this page"
              className="rounded-3xl border border-bronze/15 bg-[#F5ECDF] p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze">
                On this page
              </p>
              <ul className="mt-4 space-y-1 text-sm">
                {clauses.map((c) => (
                  <li key={c.title}>
                    <a
                      href={`#${clauseId(c.title)}`}
                      className="block rounded-lg px-2 py-1.5 text-cocoa/70 transition hover:bg-cream hover:text-umber"
                    >
                      {c.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="block rounded-lg px-2 py-1.5 font-semibold text-mocha transition hover:bg-cream hover:text-umber"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
              <div className="my-4 h-px bg-bronze/15" />
              <Link
                href={related.href}
                className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-mocha transition hover:bg-cream hover:text-umber"
              >
                {related.label}
                <ArrowUpRight className="h-4 w-4 text-bronze" />
              </Link>
            </nav>
          </aside>

          {/* Content */}
          <div className="min-w-0 space-y-16">
            <section>
              <Reveal className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-umber to-bronze-deep text-cream shadow-[0_12px_24px_-12px_rgba(92,67,52,0.8)]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-bronze">
                    {eyebrow}
                  </p>
                  <h2 className="font-display text-2xl uppercase text-midnight sm:text-3xl">
                    {heading}
                  </h2>
                </div>
              </Reveal>

              <ol className="mt-8 space-y-4">
                {clauses.map((c, i) => (
                  <li
                    key={c.title}
                    id={clauseId(c.title)}
                    className="scroll-mt-32"
                  >
                    <Reveal
                      delay={Math.min(i, 4) * 0.04}
                      className="group flex gap-5 rounded-2xl border border-bronze/15 bg-white/70 p-5 shadow-[0_20px_40px_-34px_rgba(43,31,24,0.55)] transition duration-500 hover:border-bronze/30 hover:bg-white sm:p-6"
                    >
                      <span className="font-display text-2xl leading-none text-tan transition duration-500 group-hover:text-umber">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-lg text-midnight">
                          {c.title}
                        </h3>
                        <p className="mt-2 leading-relaxed text-cocoa/75">
                          {c.text}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </section>

            {/* Contact */}
            <Reveal>
              <section
                id="contact"
                className="parchment-sky scroll-mt-32 overflow-hidden rounded-3xl border border-umber/40 p-7 text-cream sm:p-9"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-latte">
                  Questions?
                </p>
                <h2 className="mt-2 font-display text-2xl uppercase sm:text-3xl">
                  Contact us
                </h2>
                <p className="mt-3 max-w-xl text-cream/75">
                  If you have any questions about this page, please reach out.
                </p>
                <ul className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-latte" />
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all hover:text-latte"
                    >
                      {site.email}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-latte" />
                    <a
                      href={`tel:${site.phonePrimaryRaw}`}
                      className="hover:text-latte"
                    >
                      {site.phonePrimary}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-latte" />
                    <span>{site.address}</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex items-center rounded-full bg-latte px-6 py-3 text-sm font-semibold text-mocha transition hover:bg-cream"
                >
                  Go to contact page
                </Link>
              </section>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
