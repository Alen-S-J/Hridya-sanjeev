import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { unsplash } from "../data/unsplash";
import { cardHover, staggerContainer, staggerItem, viewportOnce } from "../utils/animationVariants";

export default function Blog() {
  return (
    <section id="blog" className="relative overflow-hidden bg-cream-dark py-24 md:py-32">
      <div className="pointer-events-none absolute right-10 top-24 h-64 w-64 rounded-full bg-sky/25 blur-3xl" />

      <div className="relative z-[1] mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-earth">
            Journal
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest md:text-4xl">
            Writing & resources.
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {profile.blog.map((b) => (
            <motion.article key={b.title} variants={staggerItem} className="h-full">
              <motion.div
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-forest/10 bg-cream shadow-soft"
              >
                <div className="relative aspect-[2/1] overflow-hidden">
                  <img
                    src={b.image || `${unsplash.blog}&w=1000`}
                    alt={b.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent"
                    aria-hidden
                  />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="font-display text-xl font-semibold text-forest">{b.title}</h3>
                  <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-forest/78">
                    {b.description}
                  </p>
                  {b.href ? (
                    <a
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex font-sans text-sm font-semibold text-forest underline-offset-4 hover:underline"
                    >
                      Visit
                    </a>
                  ) : (
                    <span className="mt-6 font-sans text-sm font-medium text-earth">Coming soon</span>
                  )}
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
