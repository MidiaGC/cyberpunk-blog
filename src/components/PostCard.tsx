"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/lib/types";
import { formatDateReadable, formatDateStamp } from "@/lib/format";
import { easeOut } from "@/lib/motion";

type Props = { post: Post; index?: number };

export function PostCard({ post, index = 0 }: Props) {
  return (
    <motion.article
      variants={easeOut}
      className="scanlines relative flex flex-col bg-[var(--color-bg-elevated)] border border-[var(--color-border)] clip-corner-sm neon-border-hover"
    >
      {post.cover && (
        <Link
          href={`/blog/${post.slug}`}
          className="relative block aspect-[16/9] overflow-hidden bg-[var(--color-surface)]"
          aria-label={post.title}
        >
          <Image
            src={post.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 hover:scale-105"
            priority={index < 2}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, color-mix(in srgb, var(--color-bg) 80%, transparent), transparent 60%)",
            }}
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between font-mono text-[0.7rem] tracking-widest text-[var(--color-fg-dim)]">
          <time
            dateTime={post.date}
            title={formatDateReadable(post.date)}
            className="text-[var(--color-accent-cyan)]"
          >
            {formatDateStamp(post.date)}
          </time>
          {post.readingTime && <span>· {post.readingTime}</span>}
        </div>

        <h3 className="font-display text-xl font-bold leading-tight text-[var(--color-fg)]">
          <Link
            href={`/blog/${post.slug}`}
            className="glitch transition-colors hover:text-[var(--color-accent)]"
            data-text={post.title}
          >
            {post.title}
          </Link>
        </h3>

        <p className="font-condensed text-[var(--color-fg-muted)] leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-3">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="font-mono text-[0.65rem] tracking-widest uppercase text-[var(--color-accent)] border border-[var(--color-border)] px-2 py-1"
            >
              #{tag}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}