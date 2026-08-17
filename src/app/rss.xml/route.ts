import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

// Route Handler GETs are dynamic by default since Next 15 — pin it static so
// the feed is generated at build time like sitemap.ts.
export const dynamic = "force-static";

/** Same remark stack the post pages use, so feed HTML matches the site. */
const markdown = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeStringify);

const XML_ESCAPES: Record<string, string> = {
  "<": "&lt;",
  ">": "&gt;",
  "&": "&amp;",
  '"': "&quot;",
  "'": "&apos;",
};

/** Escape rather than wrap in CDATA — post bodies can legally contain "]]>". */
function xml(value: string): string {
  return value.replace(/[<>&"']/g, (c) => XML_ESCAPES[c]);
}

export async function GET() {
  const posts = getAllPosts();

  const items = await Promise.all(
    posts.map(async (meta) => {
      const post = getPostBySlug(meta.slug);
      if (!post) return "";

      const url = `${SITE_URL}/blog/${post.slug}`;
      const html = String(await markdown.process(post.content));
      const categories = post.tags
        .map((tag) => `      <category>${xml(tag)}</category>`)
        .join("\n");

      return [
        "    <item>",
        `      <title>${xml(post.title)}</title>`,
        `      <link>${xml(url)}</link>`,
        `      <guid isPermaLink="true">${xml(url)}</guid>`,
        `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `      <description>${xml(post.excerpt)}</description>`,
        `      <content:encoded>${xml(html)}</content:encoded>`,
        categories,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    }),
  );

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(SITE_TITLE)}</title>
    <link>${xml(SITE_URL)}</link>
    <description>${xml(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${xml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items.filter(Boolean).join("\n")}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
