/**
 * Syncs repo-root data into `public/` for the Instagram section:
 * - `../work_from_instgram.json` → `public/instagram-works-metadata.json`
 * - `../Thumbnails/*` → `public/thumbnails/` (image files only)
 */
import { copyFile, mkdir, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const repoRoot = join(root, "..");

const JSON_SRC = join(repoRoot, "work_from_instgram.json");
const JSON_DST = join(root, "public", "instagram-works-metadata.json");
const THUMB_SRC = join(repoRoot, "Thumbnails");
const THUMB_DST = join(root, "public", "thumbnails");

const IMG_EXT = /\.(jpe?g|png|webp|gif)$/i;

async function main() {
  await mkdir(join(root, "public", "thumbnails"), { recursive: true });

  try {
    await copyFile(JSON_SRC, JSON_DST);
    console.log("Copied work_from_instgram.json → public/instagram-works-metadata.json");
  } catch (e) {
    console.warn("Skip JSON copy:", e.message);
  }

  try {
    const names = await readdir(THUMB_SRC);
    let n = 0;
    for (const name of names) {
      if (!IMG_EXT.test(name) || name === "desktop.ini") continue;
      await copyFile(join(THUMB_SRC, name), join(THUMB_DST, name));
      n++;
    }
    if (n) console.log(`Copied ${n} file(s) from Thumbnails/ → public/thumbnails/`);
  } catch (e) {
    console.warn("Skip Thumbnails copy:", e.message);
  }
}

main();
