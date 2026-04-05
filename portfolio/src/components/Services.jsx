import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { unsplash } from "../data/unsplash";
import { cardHover, staggerContainer, staggerItem, viewportOnce } from "../utils/animationVariants";

function Icon({ name }) {
  const common = "h-7 w-7 text-forest";
  switch (name) {
    case "search":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "share":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="2" />
          <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
          <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="2" />
          <path d="M8.5 13.5l7 3M15.5 10.5l-7-3" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "chart":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 19h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M7 16V10M12 16V6M17 16v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "cart":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 6h15l-1.5 9h-12z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="20" r="1.5" fill="currentColor" />
          <circle cx="17" cy="20" r="1.5" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-forest py-24 text-cream md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <img
          src={`${unsplash.services}&w=1800`}
          alt="Abstract analytics and marketing strategy workspace with charts and soft light"
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest/95 via-forest/88 to-earth/80" />
      </div>

      <div className="relative z-[1] mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-sky/90">
            Services
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            What I deliver for brands and teams.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-cream/85">
            End-to-end digital marketing support — from search visibility to social storytelling and
            e-commerce flows.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {profile.services.map((s) => (
            <motion.article key={s.title} variants={staggerItem} className="h-full">
              <motion.div
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="organic-blob flex h-full flex-col rounded-[1.75rem] border border-cream/15 bg-cream/10 p-8 shadow-card backdrop-blur-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream/15">
                  <Icon name={s.icon} />
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-cream/82">
                  {s.description}
                </p>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
