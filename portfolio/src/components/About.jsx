import { motion } from "framer-motion";
import { profile } from "../data/profile";
import {
  slideUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/animationVariants";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-cream to-cream-dark py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-sky/25 blur-3xl organic-blob"
        aria-hidden
      />

      <div className="relative z-[1] mx-auto flex max-w-6xl flex-col gap-14 px-5 md:flex-row md:items-start md:gap-16 md:px-8">
        {/* Profile / workspace image — first side (left in LTR) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideUp}
          className="relative order-1 aspect-[4/5] w-full shrink-0 overflow-hidden rounded-[2rem] shadow-card md:order-none md:aspect-[3/4] md:max-w-md md:flex-[0_0_42%]"
        >
          <img
            src="/images/image.jpeg"
            alt="Professional creative workspace with laptop, notebook, and warm natural light"
            className="h-full w-full object-cover object-[center_22%] md:object-center"
            loading="lazy"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-transparent"
            aria-hidden
          />
          <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-cream/25 bg-cream/90 p-4 shadow-soft backdrop-blur-md">
            <p className="font-display text-lg font-semibold text-forest">
              {profile.location}
            </p>
            <p className="mt-1 font-sans text-sm text-earth">
              Rooted in Kerala · working across India
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="order-2 min-w-0 flex-1 md:order-none"
        >
          <motion.p
            variants={staggerItem}
            className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-earth"
          >
            About
          </motion.p>
          <motion.h2
            variants={staggerItem}
            className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest md:text-4xl"
          >
            Strategy, craft, and measurable growth.
          </motion.h2>
          <motion.p
            variants={staggerItem}
            className="mt-6 font-sans text-base leading-relaxed text-forest/85 md:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div variants={staggerItem} className="mt-12 space-y-10">
            <h3 className="font-display text-xl font-semibold text-forest">
              Experience timeline
            </h3>
            <ol className="relative border-l border-forest/15 pl-8">
              {profile.experience.map((job) => (
                <li key={`${job.company}-${job.period}`} className="mb-10 last:mb-0">
                  <span
                    className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky ring-4 ring-cream"
                    aria-hidden
                  />
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-earth">
                    {job.period}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-forest">
                    {job.role}
                  </p>
                  <p className="font-sans text-sm text-forest/75">
                    {job.company} · {job.place}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-4 font-sans text-sm leading-relaxed text-forest/80">
                    {job.highlights.slice(0, 2).map((h) => (
                      <li key={h.slice(0, 40)}>{h}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
