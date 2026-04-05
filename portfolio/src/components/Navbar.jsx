import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "../data/profile";
import { easing } from "../utils/animationVariants";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#qualifications", label: "Qualifications" },
  { href: "#portfolio", label: "Work" },
  { href: "#social-media", label: "Instagram" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a
          href="#hero"
          className="flex items-center gap-2.5 tracking-tight text-forest"
        >
          <img
            src={`${import.meta.env.BASE_URL ?? "/"}brand-logo.png`.replace(/\/{2,}/g, "/")}
            alt="Minimalistic nature digital logo"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
            decoding="async"
            aria-hidden="true"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold">
              Hridyaz
              <span className="text-earth">.</span>
            </span>
            <span className="font-sans text-[11px] font-medium text-forest/70 md:text-xs">
              {profile.name}
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 rounded-full border border-forest/10 bg-cream/80 px-2 py-1.5 shadow-soft backdrop-blur-md md:flex"
          aria-label="Primary"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 font-sans text-sm font-medium text-forest/85 transition hover:bg-forest/8 hover:text-forest"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-forest/15 bg-cream/90 p-2.5 text-forest shadow-soft md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Toggle menu</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            {open ? (
              <path
                d="M6 18L18 6M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: easing }}
            className="border-b border-forest/10 bg-cream/95 px-5 pb-5 shadow-soft backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 pt-2">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-3 py-3 font-sans text-base font-medium text-forest hover:bg-forest/8"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
