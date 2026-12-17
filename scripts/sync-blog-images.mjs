/**
 * Downloads every image the blog uses (featured images and images inside
 * articles) from the WordPress site into public/images/blog/, and writes
 * src/lib/blog-images.json listing them. The site then serves only these
 * local copies, never the WordPress image URLs.
 *
 * Runs before every build (npm "prebuild"); run it by hand with
 *   npm run sync:images
 * to pick up images of newly published posts. Files already downloaded are
 * skipped. If WordPress can't be reached the existing files are kept.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const WP_API = "https://www.thesaanvigupta.com/wp-json/wp/v2";
const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public/images/blog");
const MANIFEST = path.join(ROOT, "src/lib/blog-images.json");
const UPLOADS =
  /\/wp-content\/uploads\/([^?#"'\s]+\.(?:jpe?g|png|webp|gif|avif))/i;

/** "2026/12/photo-1024x683.webp" for an upload URL, else null. */
const uploadPath = (url) => url?.match(UPLOADS)?.[1] ?? null;

async function fetchAllPosts() {
  const posts = [];
  for (let page = 1; page <= 50; page++) {
    const res = await fetch(
      `${WP_API}/posts?per_page=100&page=${page}&_embed=wp:featuredmedia&_fields=id,content,yoast_head_json,_links,_embedded`
    );
    if (!res.ok) throw new Error(`WordPress answered ${res.status}`);
    posts.push(...(await res.json()));
    if (page >= Number(res.headers.get("x-wp-totalpages") ?? 1)) break;
  }
  return posts;
}

/**
 * What a post needs: its featured image as a list of candidates in the order
 * src/lib/blog.ts prefers them (only the first that downloads is kept), and
 * every image inside the article.
 */
function imagesOf(post) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const sizes = media?.media_details?.sizes;
  const featured = [
    sizes?.large?.source_url,
    sizes?.medium_large?.source_url,
    media?.source_url,
    post.yoast_head_json?.og_image?.[0]?.url,
  ].filter((u) => uploadPath(u));
  const inline = [...(post.content?.rendered ?? "").matchAll(/<img\b[^>]*>/gi)]
    .map((m) => m[0].match(/\ssrc="([^"]+)"/i)?.[1])
    .filter((u) => uploadPath(u));
  return { featured, inline };
}

async function download(url, rel) {
  const file = path.join(OUT_DIR, rel);
  if (existsSync(file)) return "kept";
  const res = await fetch(url);
  if (!res.ok) return "failed";
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  return "downloaded";
}

async function main() {
  let posts;
  try {
    posts = await fetchAllPosts();
  } catch (err) {
    console.warn(
      `[blog images] skipped, could not reach WordPress: ${err.message}`
    );
    return;
  }

  // Each job is a list of candidate URLs; the first that downloads wins.
  // A featured image is one job; each inline image is a job of its own.
  const jobs = [];
  for (const post of posts) {
    const { featured, inline } = imagesOf(post);
    if (featured.length) jobs.push(featured);
    for (const url of inline) jobs.push([url]);
  }

  const tally = { downloaded: 0, kept: 0, failed: 0 };
  const saved = new Set();
  const queue = [...jobs];
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (queue.length) {
        const candidates = queue.shift();
        let result = "failed";
        for (const url of candidates) {
          const rel = uploadPath(url);
          if (saved.has(rel)) {
            result = "kept";
            break;
          }
          result = await download(url, rel).catch(() => "failed");
          if (result !== "failed") {
            saved.add(rel);
            break;
          }
        }
        tally[result]++;
        if (result === "failed")
          console.warn(
            `[blog images] no image could be downloaded from ${candidates.join(", ")}`
          );
      }
    })
  );

  // keep entries from earlier runs whose files are still on disk
  const previous = existsSync(MANIFEST)
    ? JSON.parse(await readFile(MANIFEST, "utf8")).images
    : [];
  const images = [...new Set([...previous, ...saved])]
    .filter((rel) => existsSync(path.join(OUT_DIR, rel)))
    .sort();

  // posts whose featured image we hold: the blog lists these first
  const held = new Set(images);
  const postsWithImage = posts
    .filter((p) => imagesOf(p).featured.some((u) => held.has(uploadPath(u))))
    .map((p) => p.id)
    .sort((a, b) => a - b);

  await writeFile(
    MANIFEST,
    JSON.stringify({ images, postsWithImage }, null, 2) + "\n"
  );

  console.log(
    `[blog images] ${posts.length} posts (${postsWithImage.length} with an image): ${tally.downloaded} downloaded, ${tally.kept} already saved, ${tally.failed} failed`
  );
}

await main();
