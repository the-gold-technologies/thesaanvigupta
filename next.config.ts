import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      // blog images are served from /images/blog (scripts/sync-blog-images.mjs)
    ],
  },
  async redirects() {
    return [
      { source: "/services", destination: "/#services", permanent: true },
      // old site pages that now live at new addresses
      {
        source: "/terms-and-conditions.html",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/tarot-card-reading.html",
        destination: "/services/tarot-card-reading",
        permanent: true,
      },
      { source: "/blog.html", destination: "/blog", permanent: true },
      // old blog: /blog/<slug>.html/ → /blog/<slug>
      {
        source: "/blog/:slug([a-z0-9-]+)\\.html",
        destination: "/blog/:slug",
        permanent: true,
      },
      // old blog pagination: …/page/3/ → …?page=3
      {
        source: "/blog/page/:n(\\d+)",
        destination: "/blog?page=:n",
        permanent: true,
      },
      {
        source: "/blog/:kind(category|tag|author)/:slug/page/:n(\\d+)",
        destination: "/blog/:kind/:slug?page=:n",
        permanent: true,
      },
      {
        source: "/services/vastu-coaching",
        destination: "/vastu-coaching",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
