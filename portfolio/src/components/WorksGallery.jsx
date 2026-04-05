import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/animationVariants";

// Load all images from the thumbnails directory synchronously
const modules = import.meta.glob("../assets/thumbnails/*.{png,jpg,jpeg,webp}", {
  eager: true
});

export default function WorksGallery() {
  const images = useMemo(() => {
    return Object.values(modules).map((mod) => mod.default || mod);
  }, []);
  const [selectedImage, setSelectedImage] = useState(null);

  // Prevent background scrolling when lightbox is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-cream-dark py-24 md:py-32" id="gallery">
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
            Visual Creatives
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest md:text-4xl">
            Social media portfolio.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-forest/85">
            A curated gallery of posters, reels, and digital assets crafted to elevate brands across various platforms.
          </p>
        </motion.div>

        {images.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>div:not(:first-child)]:mt-6"
          >
            {images.map((src, index) => (
              <motion.div
                key={`${src}-${index}`}
                variants={staggerItem}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-forest/10 bg-forest/[0.03] shadow-sm transition-all duration-300 hover:shadow-xl"
                onClick={() => setSelectedImage(src)}
              >
                <img
                  src={src}
                  alt={`Portfolio visual thumbnail ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Glassmorphic Overlay on Hover */}
                <div className="absolute inset-0 flex items-center justify-center bg-forest/0 opacity-0 backdrop-blur-0 transition-all duration-500 group-hover:bg-forest/40 group-hover:opacity-100 group-hover:backdrop-blur-sm">
                  <span className="translate-y-4 rounded-full bg-white/20 px-4 py-2 font-sans text-sm font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View Project
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-forest/20 bg-forest/[0.02]">
            <p className="font-sans text-sm text-forest/60">No thumbnails found in assets/thumbnails.</p>
          </div>
        )}
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest/80 p-4 backdrop-blur-xl md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              className="absolute right-6 top-6 z-10 rounded-full bg-white/10 p-2 text-white/80 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <motion.img
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3 }}
              src={selectedImage}
              alt="Expanded portfolio view"
              className="max-h-full max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/10"
              onClick={(e) => e.stopPropagation()} // Prevent clicking image from closing
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
