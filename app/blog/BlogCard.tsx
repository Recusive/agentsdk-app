import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface BlogCardProps {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogCard({
  slug,
  title,
  description,
  date,
  author,
  tags,
}: BlogCardProps): React.JSX.Element {
  return (
    <article className="group border-b border-border py-8 first:pt-0 last:border-b-0">
      <Link href={`/blog/${slug}`} className="block">
        <div className="flex items-center gap-3 mb-3">
          <time
            dateTime={date}
            className="font-mono text-xs text-muted"
          >
            {formatDate(date)}
          </time>
          <span className="text-border">•</span>
          <span className="font-mono text-xs text-muted">{author}</span>
        </div>

        <h2 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
          {title}
        </h2>

        <p className="text-muted leading-relaxed mb-4">{description}</p>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md bg-background-secondary px-2.5 py-0.5 font-mono text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 text-sm text-accent opacity-0 group-hover:opacity-100 transition-opacity">
            Read more
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </Link>
    </article>
  );
}
