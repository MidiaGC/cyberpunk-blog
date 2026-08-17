"use client";

import { motion } from "framer-motion";
import { easeOut } from "@/lib/motion";

type Props = {
  index: string;
  kicker: string;
  title: string;
};

export function SectionHeading({ index, kicker, title }: Props) {
  return (
    <motion.div
      variants={easeOut}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="flex items-end gap-4 border-b border-[var(--color-border)] pb-4"
    >
      <span className="font-mono text-sm text-[var(--color-accent-hot)]">
        {index}
      </span>
      <div>
        <p className="hud-label mb-1">{kicker}</p>
        <h2 className="font-display text-2xl font-bold tracking-wider text-[var(--color-fg)] sm:text-3xl">
          {title}
        </h2>
      </div>
    </motion.div>
  );
}