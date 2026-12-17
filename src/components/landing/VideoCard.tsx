"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Play, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { YouTubeIcon } from "@/components/Icons";
import { site, type Video } from "@/lib/site";

/**
 * Lightweight YouTube player: shows the thumbnail and opens a modal pop-up
 * window with the video player when tapped. Without an ID it shows a branded
 * poster that links to the channel.
 */
const TINTS = [
  {
    h: "bg-[linear-gradient(90deg,#2b1f18_0%,#2b1f18_38%,rgba(43,31,24,0.35)_70%,rgba(43,31,24,0.1))]",
    v: "bg-[linear-gradient(180deg,rgba(43,31,24,0.15)_30%,#2b1f18_95%)]",
  },
  {
    h: "bg-[linear-gradient(90deg,#5a2e17_0%,#5a2e17_38%,rgba(90,46,23,0.35)_70%,rgba(90,46,23,0.1))]",
    v: "bg-[linear-gradient(180deg,rgba(90,46,23,0.15)_30%,#4a2513_95%)]",
  },
  {
    h: "bg-[linear-gradient(90deg,#3e362e_0%,#3e362e_38%,rgba(62,54,46,0.35)_70%,rgba(62,54,46,0.1))]",
    v: "bg-[linear-gradient(180deg,rgba(62,54,46,0.15)_30%,#3e362e_95%)]",
  },
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function VideoCard({
  video,
  vertical = false,
  badge,
  variant = "default",
  eyebrow = "Guidance Video",
  className = "",
}: {
  video: Video;
  vertical?: boolean;
  /** Label for the poster's top-left tag (e.g. a channel name) */
  badge?: string;
  /** Card layout variant */
  variant?: "default" | "editorial";
  /** Top-left pill label in editorial variant */
  eyebrow?: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock scroll and handle escape key when video popup is open
  useEffect(() => {
    if (playing) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setPlaying(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  }, [playing]);

  const aspect = vertical ? "aspect-[9/16]" : "aspect-video";
  const frame = `relative block w-full overflow-hidden rounded-2xl bg-mocha shadow-[0_24px_50px_-30px_rgba(43,31,24,0.7)] ${aspect}`;

  const playBadge = (
    <span
      className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-[#c2622a] text-white shadow-lg transition group-hover:scale-110 group-hover:bg-mars ${
        vertical ? "h-9 w-12" : "h-12 w-16"
      }`}
    >
      <Play className="h-5 w-5 fill-current" />
    </span>
  );

  if (!video.id) {
    // Branded poster until a real YouTube ID is added in site.ts
    const tint = TINTS[hash(video.title) % TINTS.length];
    const label =
      badge ?? video.highlight ?? (vertical ? "Short" : "Watch on YouTube");
    return (
      <a
        href={site.socials.youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${video.title} — watch on YouTube`}
        className={`group ${frame} ${className}`}
      >
        <span
          className={`absolute inset-y-0 right-0 ${vertical ? "left-0" : "left-[30%]"}`}
        >
          <Image
            src="/images/saanvi.webp"
            alt=""
            fill
            sizes={vertical ? "240px" : "(min-width: 1024px) 480px, 70vw"}
            className={`object-cover transition duration-700 group-hover:scale-105 ${
              vertical ? "object-[50%_15%]" : "object-[50%_20%]"
            }`}
          />
        </span>
        <span className={`absolute inset-0 ${vertical ? tint.v : tint.h}`} />

        {/* top row */}
        <span className="absolute inset-x-3 top-3 flex items-center justify-between sm:inset-x-4 sm:top-4">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-black/35 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-latte backdrop-blur-sm sm:text-[10px]">
            {badge && <span className="h-1.5 w-1.5 rounded-full bg-mars" />}
            {label}
          </span>
          <YouTubeIcon className="h-5 w-5 text-white/85" />
        </span>

        {/* title */}
        <span
          className={`absolute bottom-0 left-0 p-4 text-left font-display uppercase leading-[1.15] text-cream sm:p-5 ${
            vertical
              ? "right-0 text-[13px]"
              : "right-[38%] text-base sm:text-xl"
          }`}
        >
          {video.title}
          <span className="mt-3 flex items-center gap-2 font-sans text-[10px] font-semibold normal-case tracking-[0.15em] text-latte sm:text-[11px]">
            <span
              className={`grid place-items-center rounded-full bg-[#c2622a] text-white shadow-lg transition group-hover:scale-110 group-hover:bg-mars ${vertical ? "h-7 w-7" : "h-9 w-9"}`}
            >
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
            {vertical ? "Watch" : "Watch now"}
          </span>
        </span>
      </a>
    );
  }

  return (
    <>
      {variant === "editorial" ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play: ${video.title}`}
          className={`group relative flex h-full min-h-[380px] sm:min-h-[420px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-bronze/20 bg-mocha text-left shadow-[0_24px_60px_-25px_rgba(43,31,24,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:border-latte/50 hover:shadow-[0_32px_70px_-25px_rgba(43,31,24,0.85)] ${className}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt={video.title}
            fill
            sizes="(min-width: 1024px) 400px, 90vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 via-55% to-black/25 transition-opacity duration-500 group-hover:via-black/50" />
          <div className="absolute inset-0 bg-mocha/20 mix-blend-multiply" />

          {/* Top row: latte pill + play icon */}
          <div className="relative z-10 flex items-center justify-between gap-2 p-5 sm:p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-latte px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-mocha shadow-sm">
              <Sparkles className="h-3 w-3" />
              {eyebrow}
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/40 text-cream backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-latte group-hover:bg-latte group-hover:text-mocha">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
          </div>

          {/* Bottom content: Category pill, Title, Caption, CTA */}
          <div className="relative z-10 flex flex-col p-5 pt-0 sm:p-6 sm:pt-0">
            {(badge || video.highlight) && (
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-md">
                  {badge ?? video.highlight}
                </span>
              </div>
            )}

            <h3 className="font-display text-xl font-normal uppercase leading-snug text-white transition-colors duration-300 group-hover:text-latte sm:text-2xl">
              {video.title}
            </h3>

            {video.caption && (
              <p className="mt-2.5 line-clamp-2 text-xs font-light leading-relaxed text-cream/80 sm:text-sm">
                {video.caption}
              </p>
            )}

            <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-latte transition-colors duration-300 group-hover:text-cream">
              <span>Watch video</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </div>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play: ${video.title}`}
          className={`group cursor-pointer ${frame} ${className}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt=""
            fill
            sizes={vertical ? "200px" : "(min-width: 1024px) 400px, 90vw"}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          {playBadge}
        </button>
      )}

      {/* Pop-up modal video player window */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {playing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) setPlaying(false);
                }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label={video.title}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`relative flex flex-col items-center ${
                    vertical ? "w-[min(90vw,360px)]" : "w-[min(94vw,880px)]"
                  }`}
                >
                  {/* Top bar with title and close button */}
                  <div className="mb-2.5 flex w-full items-center justify-between gap-3 px-1">
                    <p className="font-display text-xs sm:text-sm font-medium text-cream line-clamp-1">
                      {video.title}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPlaying(false)}
                      aria-label="Close video player"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/35 hover:scale-105 cursor-pointer border border-white/25"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Player Window */}
                  <div
                    className={`relative w-full overflow-hidden bg-black shadow-[0_25px_70px_rgba(0,0,0,0.95)] border border-white/20 ${
                      vertical
                        ? "aspect-[9/16] max-h-[76vh] rounded-3xl"
                        : "aspect-video max-h-[76vh] rounded-2xl"
                    }`}
                  >
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>

                  {/* Video highlight caption below player */}
                  {(video.highlight || video.caption) && (
                    <div className="mt-2.5 w-full text-center px-3">
                      <p className="text-xs text-latte line-clamp-1">
                        {video.highlight}
                        {video.highlight && video.caption && " · "}
                        {video.caption}
                      </p>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

/** Caption under a video: "<b>Highlight</b> · caption" */
export function VideoCaption({ video }: { video: Video }) {
  return (
    <p className="mt-3 text-center text-sm text-cocoa/65">
      {video.highlight && (
        <strong className="font-semibold text-bronze-deep">
          {video.highlight}
        </strong>
      )}
      {video.highlight && video.caption && " · "}
      {video.caption}
    </p>
  );
}
