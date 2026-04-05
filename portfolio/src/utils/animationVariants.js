/**
 * Shared Framer Motion variants — calm easing, premium feel.
 * Used for: scroll reveals (whileInView), staggered lists, cards, hero.
 */

export const easing = [0.22, 1, 0.36, 1];

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.65, ease: easing },
  },
};

export const slideUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easing },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easing },
  },
};

/** Hover lift for cards — Services, Portfolio, Blog */
export const cardHover = {
  rest: { y: 0, boxShadow: "0 12px 40px -8px rgb(31 61 43 / 0.12)" },
  hover: {
    y: -6,
    boxShadow: "0 24px 50px -12px rgb(31 61 43 / 0.22)",
    transition: { duration: 0.35, ease: easing },
  },
};

export const viewportOnce = {
  once: true,
  margin: "-12% 0px",
  amount: 0.2,
};
