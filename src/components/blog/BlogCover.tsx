import BronzeWheel from "@/components/landing/BronzeWheel";

/** A symbol per blog category, matching the service glyphs used on the site. */
function glyphFor(category?: string) {
  const c = category?.toLowerCase() ?? "";
  if (c.includes("numerolog")) return "✧";
  if (c.includes("vaastu") || c.includes("vastu")) return "◈";
  if (c.includes("astrolog") || c.includes("zodiac")) return "☉";
  if (c.includes("pitra") || c.includes("pitru")) return "☾";
  if (
    c.includes("festival") ||
    c.includes("diwali") ||
    c.includes("navratri") ||
    c.includes("karwa")
  )
    return "✺";
  return "✦";
}

/**
 * Stand-in cover for posts that have no image in WordPress: the bronze zodiac
 * wheel on the site's dark starfield, with the category's symbol at its heart.
 * Fills its (relatively positioned) parent.
 */
export default function BlogCover({ category }: { category?: string }) {
  return (
    <span
      aria-hidden
      className="parchment-sky deep absolute inset-0 overflow-hidden"
    >
      <span className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_35%,rgba(134,93,54,0.65),transparent_70%)]" />
      <BronzeWheel
        className="absolute left-1/2 top-[34%] h-[150%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 opacity-45"
        stroke="#e3c9a6"
        glyph="#e3c9a6"
      />
      <span className="glyph absolute left-1/2 top-[34%] grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-latte/40 bg-[#352e27]/70 text-4xl text-latte shadow-[0_0_60px_-10px_rgba(227,201,166,0.6)] backdrop-blur-sm">
        {glyphFor(category)}
      </span>
    </span>
  );
}
