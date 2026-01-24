import { BlogCard } from "./BlogCard";

interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
}

interface BlogListProps {
  posts: BlogPost[];
}

export function BlogList({ posts }: BlogListProps): React.JSX.Element {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted">No blog posts yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border">
      {posts.map((post) => (
        <BlogCard key={post.slug} {...post} />
      ))}
    </div>
  );
}
