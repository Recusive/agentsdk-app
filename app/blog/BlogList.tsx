import type { BlogPostMeta } from "@/lib/blog";
import { FadeIn } from "@/components/ui/fade-in";
import { BlogCard } from "./BlogCard";
import { SectionDivider } from "@/components/ui/section-divider";

interface BlogListProps {
  posts: BlogPostMeta[];
}

export function BlogList({ posts }: BlogListProps): React.JSX.Element {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16 lg:px-[39px]">
        <p className="text-muted font-mono text-sm">No blog posts yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <>
      {posts.map((post, index) => {
        // Stagger delay: 50ms per post, capped at 200ms for posts beyond the 4th
        const delay = Math.min(index * 50, 200);

        return (
          <div key={post.slug}>
            <section className="py-8 sm:py-12 lg:px-[39px]">
              <FadeIn delay={delay}>
                <BlogCard {...post} />
              </FadeIn>
            </section>
            {index < posts.length - 1 && <SectionDivider />}
          </div>
        );
      })}
    </>
  );
}
