"use client";

import { motion } from "framer-motion";
import type { Post } from "@/lib/types";
import { PostCard } from "./PostCard";
import { staggerContainer } from "@/lib/motion";
import { SectionHeading } from "./SectionHeading";

type Props = { posts: Post[] };

export function PostGrid({ posts }: Props) {
  return (
    <section
      id="posts"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SectionHeading index="01" kicker="// DISPATCH_LOG" title="RECENT TRANSMISSIONS" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {posts.map((post, i) => (
          <PostCard key={post.slug} post={post} index={i} />
        ))}
      </motion.div>
    </section>
  );
}