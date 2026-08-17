import { Hero } from "@/components/Hero";
import { PostGrid } from "@/components/PostGrid";
import { About } from "@/components/About";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  // The homepage is the archive — every post is reachable from here. Revisit
  // with a dedicated /blog index once this list gets long enough to scroll.
  const posts = getAllPosts();

  return (
    <>
      <Hero />
      <PostGrid posts={posts} />
      <About />
    </>
  );
}