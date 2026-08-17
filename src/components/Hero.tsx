"use client";

import { motion } from "framer-motion";
import { GlitchText } from "./GlitchText";
import { ScrollIndicator } from "./ScrollIndicator";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pt-20 text-center sm:px-6"
    >
      <motion.p
        className="hud-label mb-4 text-[var(--color-accent-cyan)]"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <span className="hud-bracket">[</span> uplink.established{" "}
        <span className="hud-bracket">]</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <GlitchText
          as="h1"
          text="V"
          reveal
          className="font-display text-[clamp(5rem,18vw,12rem)] font-bold leading-none text-[var(--color-fg)] text-glow-yellow"
        />
      </motion.div>

      <motion.p
        className="font-mono text-sm tracking-[0.3em] text-[var(--color-fg-muted)] mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
      >
        {"//"} NETRUNNER · BUILDER · DISPATCH_WRITER
      </motion.p>

      <motion.h2
        className="font-display max-w-2xl mt-8 text-xl text-[var(--color-fg)] sm:text-2xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        Long-form dispatches from the Net — systems, software, and the quiet
        violence of <span className="text-[var(--color-accent)]">deadlines</span>.
      </motion.h2>

      <ScrollIndicator />
    </section>
  );
}