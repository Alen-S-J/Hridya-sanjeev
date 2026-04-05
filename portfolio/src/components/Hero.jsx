import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { unsplash } from "../data/unsplash";
import { profile } from "../data/profile";
import {
  staggerContainer,
  staggerItem,
  easing,
} from "../utils/animationVariants";

/**
 * Parallax hero: background moves slower than scroll (useScroll/useTransform).
 * Staggered text uses staggerContainer/staggerItem for calm entrance.
 */
export default function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 120],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 1.06],
  );

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-[100svh] overflow-hidden bg-forest"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={`${unsplash.hero}&w=1920`}
          alt="Minimal office with plants and laptop suggesting nature and digital work in balance"
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-forest/92 via-forest/55 to-earth/40"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(135,196,255,0.2),_transparent_55%)]"
          aria-hidden
        />
      </motion.div>

      <div className="grain pointer-events-none absolute inset-0 z-[1]" />

      <div className="relative z-[2] mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-24 pt-32 md:px-8 md:pb-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-2xl text-left"
        >
          <motion.p
            variants={staggerItem}
            className="font-sans text-sm font-semibold uppercase tracking-[0.3em] text-sky/95"
          >
            {profile.role}
          </motion.p>
          <motion.h1
            variants={staggerItem}
            className="font-display mt-4 text-4xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {profile.heroHeadline}
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-cream/90 md:text-xl"
          >
            {profile.heroSub}
          </motion.p>
          <motion.div
            variants={staggerItem}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#portfolio"
              className="organic-blob inline-flex items-center justify-center bg-sky px-8 py-3.5 font-sans text-sm font-semibold text-forest shadow-soft transition hover:brightness-105"
              whileHover={reduceMotion ? {} : { scale: 1.02 }}
              whileTap={reduceMotion ? {} : { scale: 0.98 }}
              transition={{ ease: easing, duration: 0.25 }}
            >
              View Case Studies
            </motion.a>
            <motion.a
              href="#social-media"
              className="inline-flex items-center justify-center rounded-full border border-cream/35 bg-cream/10 px-8 py-3.5 font-sans text-sm font-semibold text-cream backdrop-blur-sm transition hover:bg-cream/18"
              whileHover={reduceMotion ? {} : { y: -2 }}
              transition={{ ease: easing, duration: 0.25 }}
            >
              See Instagram Samples
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {!reduceMotion && (
        <>
          <motion.div
            className="pointer-events-none absolute -left-20 top-24 z-[1] h-56 w-56 rounded-full bg-sky/25 blur-3xl organic-blob"
            aria-hidden
            animate={{ y: [0, -14, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -right-16 bottom-40 z-[1] h-48 w-48 rounded-full bg-earth/30 blur-3xl organic-blob"
            aria-hidden
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <motion.div
        className="absolute bottom-8 left-1/2 z-[2] hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 0.85, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6, ease: easing }}
        aria-hidden
      >
        <div className="h-10 w-6 rounded-full border-2 border-cream/40 p-1">
          <motion.div
            className="mx-auto h-2 w-1 rounded-full bg-cream/70"
            animate={reduceMotion ? {} : { y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
