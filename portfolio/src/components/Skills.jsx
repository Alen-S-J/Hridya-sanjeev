import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { profile } from "../data/profile";
import { unsplash } from "../data/unsplash";
import {
  slideUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/animationVariants";

function SkillBarInner({ title, detail, level }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%", amount: 0.3 });

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-forest/10 bg-cream/80 p-6 shadow-soft backdrop-blur-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-forest">{title}</h3>
        <span className="font-mono text-xs tabular-nums text-earth">{level}%</span>
      </div>
      <p className="mt-2 font-sans text-sm leading-relaxed text-forest/75">{detail}</p>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-forest/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sky to-forest-muted"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        backgroundImage: `linear-gradient(165deg, rgba(245,245,220,0.97) 0%, rgba(245,245,220,0.92) 40%, rgba(200,227,255,0.35) 100%), url(${unsplash.skills}&w=1600)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-[1] mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideUp}
          className="max-w-2xl"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-earth">
            Skills
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest md:text-4xl">
            Depth across SEO, social, content, and analytics.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-forest/85">
            Bars animate on scroll to reflect proficiency emphasis — grounded in your resume’s core
            skill groups.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          {profile.skillGroups.map((s) => (
            <motion.div key={s.title} variants={staggerItem}>
              <SkillBarInner title={s.title} detail={s.items} level={s.level} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
