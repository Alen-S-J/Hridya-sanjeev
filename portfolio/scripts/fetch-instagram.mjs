/**
 * Build-time fetch for Instagram Basic Display API.
 * Run: npm run fetch:instagram
 * Requires INSTAGRAM_ACCESS_TOKEN in .env (never use VITE_ — keep token off the client).
 *
 * @see https://developers.facebook.com/docs/instagram-basic-display-api
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "..", "public", "instagram-feed.json");

const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();

if (!token) {
  console.error(
    "Missing INSTAGRAM_ACCESS_TOKEN. Add it to .env (not VITE_) and run:\n" +
      "  npm run fetch:instagram\n",
  );
  process.exit(1);
}

const fields = [
  "id",
  "caption",
  "media_type",
  "media_url",
  "permalink",
  "thumbnail_url",
  "timestamp",
].join(",");

const url = new URL("https://graph.instagram.com/me/media");
url.searchParams.set("fields", fields);
url.searchParams.set("access_token", token);
url.searchParams.set("limit", "50");

const res = await fetch(url);
const body = await res.json();

if (!res.ok || body.error) {
  console.error("Instagram API error:", body.error ?? body);
  process.exit(1);
}

const data = Array.isArray(body.data) ? body.data : [];
await writeFile(outPath, JSON.stringify(data, null, 2), "utf8");
console.log(`Wrote ${data.length} item(s) to public/instagram-feed.json`);
