import { motion } from "framer-motion";
import { profile } from "../data/profile";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/animationVariants";

export default function Qualifications() {
  return (
    <section
      id="qualifications"
      className="relative overflow-hidden bg-cream py-24 md:py-32"
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-16"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-earth">
            Credentials
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest md:text-4xl">
            Education & Certifications.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-forest/85">
            Academic foundation and professional certifications that ground my marketing strategies in data and best practices.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-12 lg:grid-cols-2"
        >
          {/* Education Column */}
          <motion.div variants={staggerItem} className="space-y-8">
            <h3 className="font-display text-xl font-bold tracking-tight text-forest flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-cream text-sm">01</span>
              Academic Education
            </h3>
            <div className="space-y-6 border-l border-forest/10 ml-4 pl-6">
              {profile.education.map((edu, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-forest bg-cream" />
                  <p className="font-sans text-xs font-bold uppercase tracking-widest text-earth">
                    {edu.period}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-semibold text-forest">
                    {edu.title}
                  </h4>
                  <p className="mt-1 font-sans text-sm text-forest/70">{edu.place}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div variants={staggerItem} className="space-y-8">
            <h3 className="font-display text-xl font-bold tracking-tight text-forest flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-cream text-sm">02</span>
              Professional Certifications
            </h3>
            <div className="grid gap-4">
              {profile.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="group flex items-start gap-4 rounded-2xl border border-forest/5 bg-white p-5 shadow-sm transition-all hover:border-forest/20 hover:shadow-md"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest/5 text-forest group-hover:bg-forest group-hover:text-cream transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 15l-2 5L9 9l11 4-5 2zm0 0l4 8 1-11-11 4 6 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-forest leading-snug">
                      {cert}
                    </h4>
                    <p className="mt-1 font-sans text-[11px] uppercase tracking-wider text-forest/50">
                      Verified Credential
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
