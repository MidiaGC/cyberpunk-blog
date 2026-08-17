import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Post, PostFrontMatter } from "./types";
export { formatDateStamp, formatDateReadable } from "./format";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

function isPostFile(fileName: string): boolean {
  return /\.(mdx|md)$/.test(fileName);
}

function toSlug(fileName: string): string {
  return fileName.replace(/\.(mdx|md)$/, "");
}

/** Load all posts metadata (sorted newest first). Content is NOT loaded. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs.readdirSync(POSTS_DIR).filter(isPostFile);

  const posts: Post[] = files.map((file) => {
    const slug = toSlug(file);
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const fm = data as PostFrontMatter;
    const rt = readingTime(content);

    return {
      slug,
      title: fm.title ?? slug,
      date: fm.date ?? new Date().toISOString(),
      tags: fm.tags ?? [],
      excerpt: fm.excerpt ?? "",
      cover: fm.cover,
      readingTime: rt.text,
      substackId: fm.substackId,
      substackUrl: fm.substackUrl,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Load a single post including raw MDX content. Returns null if missing. */
export function getPostBySlug(slug: string): (Post & { content: string }) | null {
  const candidates = [`${slug}.mdx`, `${slug}.md`];
  for (const name of candidates) {
    const full = path.join(POSTS_DIR, name);
    if (fs.existsSync(full)) {
      const raw = fs.readFileSync(full, "utf8");
      const { data, content } = matter(raw);
      const fm = data as PostFrontMatter;
      const rt = readingTime(content);
      return {
        slug,
        title: fm.title ?? slug,
        date: fm.date ?? new Date().toISOString(),
        tags: fm.tags ?? [],
        excerpt: fm.excerpt ?? "",
        cover: fm.cover,
        readingTime: rt.text,
        substackId: fm.substackId,
        substackUrl: fm.substackUrl,
        content,
      };
    }
  }
  return null;
}

/** Stable slugs for static generation. */
export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}
