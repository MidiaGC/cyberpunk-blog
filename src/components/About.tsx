"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { easeOut } from "@/lib/motion";

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6"
    >
      <SectionHeading index="02" kicker="// IDENTITY" title="WHO IS ON THE OTHER END" />

      <motion.div
        variants={easeOut}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-start"
      >
        <div className="relative h-28 w-28 shrink-0 clip-corner-sm border border-[var(--color-accent)] bg-[var(--color-surface)] flex items-center justify-center">
          <span className="font-display text-5xl font-bold text-[var(--color-accent)] text-glow-yellow">
            V
          </span>
        </div>
        <div className="font-condensed text-lg leading-relaxed text-[var(--color-fg-muted)] space-y-4">
          <p>
            I&apos;m <span className="text-[var(--color-fg)]">V</span> — a
            netrunner who writes code by day and dispatches by night. I build
            distributed systems, ship to the edge, and have strong opinions
            about <span className="text-[var(--color-accent-cyan)]">error
            messages</span>.
          </p>
          <p>
            This blog is the logbook. No hot takes, no engagement farming —
            just field notes from the work itself, written in the gap between
            shipping and the next deadline.
          </p>
          <ul className="font-mono text-sm text-[var(--color-fg-dim)] space-y-1 pt-2">
            <li><span className="text-[var(--color-accent)]">{`>`}</span> based: night city, earth</li>
            <li><span className="text-[var(--color-accent)]">{`>`}</span> stack: ts · go · postgres · edge</li>
            <li><span className="text-[var(--color-accent)]">{`>`}</span> status: <span className="text-[var(--color-accent-cyan)]">online</span></li>
          </ul>
        </div>
      </motion.div>
    </section>
  );
}