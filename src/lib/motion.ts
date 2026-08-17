import type { Variants } from "framer-motion";

/** Shared motion variants honoring prefers-reduced-motion. */

export const easeOut: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

/** Use on motion wrappers: respects reduced motion automatically via Framer Motion. */
export const viewportOnce = { once: true, amount: 0.2 } as const;
