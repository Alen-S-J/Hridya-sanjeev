import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { unsplash } from "../data/unsplash";
import { cardHover, staggerContainer, staggerItem, viewportOnce } from "../utils/animationVariants";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-cream py-24 md:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 translate-x-1/3 -translate-y-1/4 rounded-full bg-sky/20 blur-3xl organic-blob" />

      <div className="relative z-[1] mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-earth">
            Case studies
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest md:text-4xl">
            Projects that show range — from e-commerce to research.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-8 lg:grid-cols-2"
        >
          {profile.projects.map((p) => (
            <motion.article key={p.title} variants={staggerItem} className="flex flex-col">
              <motion.div
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="overflow-hidden rounded-[1.75rem] border border-forest/10 bg-cream shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={`${unsplash.portfolio}&w=1200`}
                    alt="Business analytics dashboard and growth metrics on a laptop screen"
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest/65 via-forest/10 to-transparent"
                    aria-hidden
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-display text-xl font-semibold text-forest">{p.title}</h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-forest/80">
                    {p.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-forest/10 pt-5 font-sans text-sm text-forest/75">
                    {p.results.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
