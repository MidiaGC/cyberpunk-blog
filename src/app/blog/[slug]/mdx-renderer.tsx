"use client";

import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

type Props = { source: string };

/**
 * Server-component MDX renderer (next-mdx-remote/rsc). Kept in its own
 * client-surrounded module so the post route can lazy-import it without
 * pulling MDX tooling into the landing page bundle.
 */
export default function MdxRenderer({ source }: Props) {
  const options: MDXRemoteProps["options"] = {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [
        rehypeSlug,
        [rehypeAutolinkHeadings, { behavior: "wrap" }],
      ],
    },
  };
  return <MDXRemote source={source} options={options} />;
}