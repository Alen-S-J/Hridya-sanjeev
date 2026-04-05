import { useMemo } from "react";
import { motion } from "framer-motion";
import InstagramWorkCard from "./InstagramWorkCard";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/animationVariants";
import { instagramWorks } from "../data/instagramWorks";
import { mergeWorksWithMetadata } from "../utils/mergeInstagramMetadata";
import metadataRows from "../data/instagram-works-metadata.json";
// Load all images from the thumbnails directory synchronously
const allModules = import.meta.glob("../assets/thumbnails/*.{png,jpg,jpeg,webp}", {
  eager: true,
});

export default function SocialMediaFeed() {
  const items = useMemo(() => {
    const base = mergeWorksWithMetadata(instagramWorks, Array.isArray(metadataRows) ? metadataRows : []);
    const usedIds = new Set(base.map((b) => b.id));

    // Find orphans: any image in assets that's NOT in our instagramWorks list
    const orphans = Object.keys(allModules)
      .map((path) => {
        const parts = path.split("/");
        const fileName = parts[parts.length - 1];
        const id = fileName.split(".")[0];
        return { id, path };
      })
      .filter((o) => !usedIds.has(o.id) && !o.path.includes("instagram.com")) // Don't include redundant long-name versions
      .map((o) => ({
        id: o.id,
        url: `https://www.instagram.com/reel/${o.id}/`, // Best guess fallback
        kind: "post",
        __orphan: true,
      }));

    return [...base, ...orphans];
  }, []);

  const hasMeta = items?.some((it) => it.__enriched) ?? false;

  return (
    <section
      id="social-media"
      className="relative overflow-hidden bg-gradient-to-b from-cream to-cream-dark py-24 md:py-32"
    >
      {/* Decorative background blob */}
      <div
        className="pointer-events-none absolute -left-32 top-10 h-[500px] w-[500px] rounded-full bg-forest/5 blur-[120px]"
        aria-hidden
      />

      <div className="relative z-[1] mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-16"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-earth">
            Social & Content
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest md:text-4xl">
            Social media portfolio.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-forest/85">
            A feed-style selection of real posts managed across social media, showing organic reach, creative copywriting, and engagement.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item, index) => (
            <motion.div
              key={`${String(item.id)}-${index}`}
              variants={staggerItem}
              className="min-w-0"
            >
              <InstagramWorkCard item={item} index={index} />
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-14 text-center font-sans text-xs text-forest/65">
          {`Viewing ${items.length} work items · Including ${items.filter(i => i.__orphan).length} additional creatives`}
        </p>
      </div>
    </section>
  );
}
