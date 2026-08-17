"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <motion.a
      href="#posts"
      aria-label="Scroll to posts"
      className="group mt-12 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6 }}
    >
      <span className="hud-label text-[var(--color-fg-dim)] group-hover:text-[var(--color-accent)] transition-colors">
        scroll
      </span>
      <span className="relative block h-12 w-6 overflow-hidden border border-[var(--color-border)]">
        <motion.span
          className="absolute left-1/2 top-0 h-2 w-1 -translate-x-1/2 bg-[var(--color-accent)]"
          animate={{ y: [0, 36, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </span>
    </motion.a>
  );
}