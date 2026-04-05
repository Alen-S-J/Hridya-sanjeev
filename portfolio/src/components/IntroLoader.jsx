import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { unsplash } from "../data/unsplash";
import { profile } from "../data/profile";
import { easing } from "../utils/animationVariants";

const BASE = import.meta.env.BASE_URL ?? "/";

/** Profile photo first, then brand intro, then remote hero */
const LOCAL_IMAGES = ["/images/image.jpeg", "/images/intro.jpg"];
const REMOTE_SLIDE = unsplash.introSlide;
const BRAND_LOGO = `${BASE}brand-logo.png`.replace(/\/{2,}/g, "/");

const MIN_LOADING_MS_DEFAULT = 900;

function IntroCopy({ className, align = "center" }) {
  const isLeft = align === "left";
  return (
    <div
      className={`flex flex-col ${isLeft ? "text-left" : "text-center"} ${className ?? ""}`}
    >
      <motion.p
        className="font-sans text-sm font-medium uppercase tracking-[0.35em] text-sky/95"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: easing }}
      >
        Portfolio
      </motion.p>
      <motion.h1
        className="font-display mt-4 text-4xl font-semibold tracking-tight text-cream sm:text-5xl md:text-5xl lg:text-6xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.75, ease: easing }}
      >
        {profile.name}
      </motion.h1>
      <motion.p
        className={`mt-3 max-w-md font-sans text-base text-cream/85 sm:text-lg ${isLeft ? "" : "mx-auto"}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.6 }}
      >
        {profile.role} · {profile.tagline}
      </motion.p>
    </div>
  );
}

/**
 * Phase 1: full-screen loading (assets + min time).
 * Phase 2: image intro + progress, then fade out to site.
 */
export default function IntroLoader({ onComplete }) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState("loading");
  const [progress, setProgress] = useState(0);
  const [loadScreenProgress, setLoadScreenProgress] = useState(0);
  const [slide, setSlide] = useState(0);
  const [exiting, setExiting] = useState(false);
  const fadeOutRef = useRef(false);
  const exitingRef = useRef(false);
  const finishedRef = useRef(false);

  const slides = reduceMotion
    ? [LOCAL_IMAGES[0]]
    : [...LOCAL_IMAGES, REMOTE_SLIDE];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  /** Preload + minimum loading screen time, then hand off to intro */
  useEffect(() => {
    let cancelled = false;
    const minLoading = reduceMotion ? 400 : MIN_LOADING_MS_DEFAULT;
    const urls = [BRAND_LOGO, ...LOCAL_IMAGES, REMOTE_SLIDE];
    const start = performance.now();

    const loaders = urls.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = img.onerror = () => resolve();
          img.src = src;
        }),
    );

    const fontReady =
      document.fonts?.ready?.catch(() => {}) ?? Promise.resolve();

    let raf;
    const tickLoad = () => {
      if (cancelled) return;
      const elapsed = performance.now() - start;
      const fake = Math.min(95, (elapsed / (minLoading + 400)) * 100);
      setLoadScreenProgress((p) => Math.max(p, Math.round(fake)));
      raf = requestAnimationFrame(tickLoad);
    };
    raf = requestAnimationFrame(tickLoad);

    Promise.all([...loaders, fontReady]).then(() => {
      if (cancelled) return;
      setLoadScreenProgress(100);
      const elapsed = performance.now() - start;
      const wait = Math.max(0, minLoading - elapsed);
      setTimeout(() => {
        if (!cancelled) setPhase("intro");
      }, wait);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  /** Intro phase: assets already preloaded — progress timer, slides, then exit */
  useEffect(() => {
    if (phase !== "intro") return;
    let cancelled = false;
    const minMs = reduceMotion ? 400 : 2200;
    const perSlide = reduceMotion ? 0 : 900;
    const waitExit = reduceMotion ? 120 : 650;

    const start = performance.now();
    let raf;

    const tick = () => {
      const elapsed = performance.now() - start;
      const loadFrac = Math.min(1, elapsed / minMs);
      const target = Math.min(99, Math.round(loadFrac * 100));
      setProgress((p) => Math.max(p, target));
      if (elapsed < minMs - 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const doneTimer = setTimeout(() => {
      if (cancelled) return;
      setProgress(100);
      setTimeout(() => {
        if (cancelled) return;
        fadeOutRef.current = true;
        exitingRef.current = true;
        setExiting(true);
      }, waitExit);
    }, minMs);

    const slideTimer =
      !reduceMotion &&
      setInterval(() => {
        setSlide((s) => (s + 1) % slides.length);
      }, perSlide);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(doneTimer);
      if (slideTimer) clearInterval(slideTimer);
    };
  }, [phase, reduceMotion, slides.length]);

  function handleExitComplete() {
    if (fadeOutRef.current && exitingRef.current && !finishedRef.current) {
      finishedRef.current = true;
      onComplete?.();
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col bg-forest text-cream"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        ease: easing,
      }}
      onAnimationComplete={handleExitComplete}
      aria-busy={phase === "loading"}
    >
      <AnimatePresence mode="wait">
        {phase === "loading" && (
          <motion.div
            key="loading"
            className="absolute inset-0 z-[200] flex flex-col bg-gradient-to-br from-forest via-[#243d30] to-earth"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: easing }}
          >
            <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />

            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <motion.div
                className="relative mb-10 flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: easing }}
              >
                {!reduceMotion && (
                  <>
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-cream/20"
                      aria-hidden
                    />
                    <motion.div
                      className="absolute inset-[-4px] rounded-full border-2 border-transparent border-t-sky border-r-sky/40"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1.1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      aria-hidden
                    />
                  </>
                )}
                <img
                  src={BRAND_LOGO}
                  alt={`${profile.name} — brand logo`}
                  className="relative z-[1] h-28 w-28 object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.35)] sm:h-32 sm:w-32"
                  width={128}
                  height={128}
                  decoding="async"
                />
              </motion.div>

              <motion.p
                className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-sky/90"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.45 }}
              >
                Loading
              </motion.p>
              <h2 className="font-display mt-3 max-w-md text-2xl font-semibold text-cream sm:text-3xl">
                Preparing your experience
              </h2>
              <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-cream/70">
                Warming up visuals and typography — almost there.
              </p>

              <div className="mt-12 h-1 w-full max-w-xs overflow-hidden rounded-full bg-cream/15">
                <motion.div
                  className="h-full rounded-full bg-sky"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadScreenProgress}%` }}
                  transition={{ ease: easing, duration: 0.25 }}
                />
              </div>
              <p className="mt-3 font-mono text-xs tabular-nums text-cream/55">
                {loadScreenProgress}%
              </p>
            </div>

            <p className="pb-8 text-center font-sans text-xs text-cream/45">
              {profile.name} · Digital marketing portfolio
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === "intro" && (
        <div className="relative flex min-h-0 flex-1 flex-col md:flex-row md:min-h-0">
          <div className="relative min-h-[48svh] w-full shrink-0 overflow-hidden md:min-h-0 md:w-[50%] md:max-w-[50%] md:flex-1">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={slide}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.2 : 0.85, ease: easing }}
              >
                <img
                  src={slides[slide]}
                  alt="Warm, natural workspace and creative atmosphere introducing the portfolio"
                  className="h-full w-full object-cover object-[center_25%] md:object-[center_30%]"
                  decoding="async"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-forest/30 via-forest/45 to-forest/80 md:hidden"
                  aria-hidden
                />
                <div
                  className="absolute inset-0 hidden bg-gradient-to-r from-transparent via-forest/15 to-forest/80 md:block"
                  aria-hidden
                />
              </motion.div>
            </AnimatePresence>
            <div className="grain pointer-events-none absolute inset-0 z-[1]" />

            <div className="absolute inset-0 z-[2] flex items-center justify-center px-6 md:hidden">
              <IntroCopy />
            </div>
          </div>

          <div className="relative z-[2] hidden min-h-0 w-full flex-col justify-center bg-forest px-10 py-12 md:flex md:w-[50%] md:max-w-[50%] md:flex-1 md:px-12 lg:px-14">
            <IntroCopy align="left" />
          </div>
        </div>
      )}

      {phase === "intro" && (
        <div className="relative z-[3] border-t border-cream/10 bg-forest/95 px-6 py-5 backdrop-blur-md">
          <div className="mx-auto flex max-w-xl items-center gap-4 md:max-w-5xl">
            <span className="hidden font-sans text-xs text-cream/50 sm:inline">Intro</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-cream/15">
              <motion.div
                className="h-full rounded-full bg-sky"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: easing, duration: 0.35 }}
              />
            </div>
            <span className="font-mono text-xs tabular-nums text-cream/80">{progress}%</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
