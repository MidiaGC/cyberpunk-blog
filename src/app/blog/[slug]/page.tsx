import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import { formatDateReadable, formatDateStamp } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.excerpt,
    // Substack refuses to emit a canonical pointing anywhere but itself, so we
    // concede: once a post is live there, that copy is the origin. Flip this to
    // always self-canonical when this site moves off a *.vercel.app subdomain.
    alternates: { canonical: post.substackUrl ?? `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  // Lazy import keeps client MDX bundle out of the landing page.
  const { default: MDXPost } = await import("./mdx-renderer");
  return (
    <article className="relative mx-auto max-w-3xl px-4 pt-28 pb-24 sm:px-6">
      <Link
        href="/#posts"
        className="glitch font-mono text-xs tracking-widest text-[var(--color-fg-muted)] hover:text-[var(--color-accent)]"
        data-text="← BACK_TO_DISPATCH_LOG"
      >
        ← BACK_TO_DISPATCH_LOG
      </Link>

      <header className="mt-8 border-b border-[var(--color-border)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[0.7rem] tracking-widest">
          <time
            dateTime={post.date}
            title={formatDateReadable(post.date)}
            className="text-[var(--color-accent-cyan)]"
          >
            {formatDateStamp(post.date)}
          </time>
          {post.readingTime && (
            <span className="text-[var(--color-fg-dim)]">· {post.readingTime}</span>
          )}
        </div>
        <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-[var(--color-fg)] sm:text-4xl">
          {post.title}
        </h1>
        <ul className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="font-mono text-[0.65rem] tracking-widest uppercase text-[var(--color-accent)] border border-[var(--color-border)] px-2 py-1"
            >
              #{tag}
            </li>
          ))}
        </ul>
      </header>

      <div className="prose-cyber mt-10 font-condensed text-lg leading-relaxed text-[var(--color-fg)]">
        <MDXPost source={post.content} />
      </div>
    </article>
  );
}