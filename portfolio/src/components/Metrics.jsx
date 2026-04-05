import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { profile } from "../data/profile";
import { unsplash } from "../data/unsplash";
import { slideUp, viewportOnce, easing as easeCurve } from "../utils/animationVariants";

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%", amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const durationMs = 1400;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold text-forest md:text-5xl">
      {display}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  return (
    <section
      id="metrics"
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(245,245,220,0.94) 0%, rgba(31,61,43,0.92) 100%), url(${unsplash.metrics}&w=1800)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" />

      <div className="relative z-[1] mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideUp}
          className="max-w-2xl text-cream"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-sky/90">
            At a glance
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Numbers that frame the story.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-cream/85">
            Animated counters run once when this section enters view — calm motion, no distraction
            loops.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65, ease: easeCurve, delay: 0.08 }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {profile.metrics.map((m) => (
            <div
              key={m.label}
              className="organic-blob rounded-2xl border border-cream/20 bg-cream/10 p-8 text-center shadow-soft backdrop-blur-md"
            >
              <AnimatedCounter value={m.value} suffix={m.suffix} />
              <p className="mt-3 font-sans text-sm font-medium uppercase tracking-wide text-cream/80">
                {m.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
