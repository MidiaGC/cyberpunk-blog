export type PostFrontMatter = {
  title: string;
  date: string; // ISO yyyy-mm-dd
  tags: string[];
  excerpt: string;
  cover?: string; // optional cover image url/path
  readingTime?: string;
  /**
   * Substack draft id, stamped by `npm run publish:substack` once the post has been
   * pushed. Its presence is what stops a second push creating a duplicate.
   */
  substackId?: string;
  /**
   * Public Substack URL. Only exists after you hit publish in their editor, so
   * it is pasted in by hand; when set, the post page's canonical points here.
   */
  substackUrl?: string;
};

export type Post = PostFrontMatter & {
  slug: string;
  /** Raw MDX source, loaded lazily only on the post page */
  content?: string;
};

export type NavItem = {
  label: string;
  href: string;
};
