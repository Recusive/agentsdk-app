import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { BlogPostMeta } from '@/app/blog/_lib';

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function BlogCard({
  slug,
  title,
  description,
  date,
  author,
  tags,
}: BlogPostMeta): React.JSX.Element {
  return (
    <article className="blog-post-item group">
      <Link href={`/blog/${slug}`} className="block">
        <div className="flex items-center gap-3 mb-3">
          <time
            dateTime={date}
            className="font-mono text-[11px] sm:text-xs text-muted uppercase tracking-wide"
          >
            {formatDate(date)}
          </time>
          <span className="text-border">·</span>
          <span className="font-mono text-[11px] sm:text-xs text-muted">{author}</span>
        </div>

        <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-200">
          {title}
        </h2>

        <p className="text-sm sm:text-base text-muted leading-relaxed mb-4">{description}</p>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md bg-card-bg border border-border px-2 py-0.5 font-mono text-[10px] sm:text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 text-sm text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            Read more
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
