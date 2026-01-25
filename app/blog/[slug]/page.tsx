import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header, SectionLabel } from "@/components/shared";
import { SectionDivider } from "@/components/ui/section-divider";
import { getPostBySlug, getAllSlugs, getRelatedPosts } from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const footerLinks = [
  { label: "Docs", href: "/docs" },
  { label: "crates.io", href: "https://crates.io/crates/agents-sdk", external: true },
  { label: "GitHub", href: "https://github.com/Recusive/agentsdk", external: true },
  { label: "Discord", href: "https://discord.gg/recursive-labs", external: true },
];

// Cache formatted dates to avoid repeated Date object creation (rule: js-cache-function-results)
const dateCache = new Map<string, string>();

function formatDate(dateString: string): string {
  const cached = dateCache.get(dateString);
  if (cached) return cached;

  const formatted = new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  dateCache.set(dateString, formatted);
  return formatted;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export function generateStaticParams(): { slug: string }[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps): Promise<React.JSX.Element> {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <Header />
        <main className="relative max-w-[1000px] w-full mx-auto px-4 sm:px-6 lg:px-[10px] lg:border-x lg:border-border flex-1 flex flex-col">
          <section className="py-16 lg:px-[39px] text-center">
            <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
              Post Not Found
            </h1>
            <p className="text-muted mb-8">
              The blog post you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const relatedPosts = getRelatedPosts(post.slug);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="relative max-w-[1000px] w-full mx-auto px-4 sm:px-6 lg:px-[10px] lg:border-x lg:border-border flex-1 flex flex-col">
        {/* Article Header Section */}
        <section className="py-8 sm:py-12 lg:py-16 lg:px-[39px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-6 font-mono text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <time
              dateTime={post.date}
              className="font-mono text-[11px] sm:text-xs text-muted uppercase tracking-wide"
            >
              {formatDate(post.date)}
            </time>
            <span className="text-border">·</span>
            <span className="font-mono text-[11px] sm:text-xs text-muted">
              {post.author}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-foreground mb-4">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-3xl">
            {post.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md bg-card-bg border border-border px-2 py-0.5 font-mono text-[10px] sm:text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* Article Content Section */}
        <section className="py-8 sm:py-12 lg:px-[39px]">
          <article className="prose max-w-3xl">
            {post.content.split("\n\n").map((paragraph, index) => {
              const trimmed = paragraph.trim();

              if (trimmed.startsWith("## ")) {
                return (
                  <h2
                    key={index}
                    className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-3 mt-8 first:mt-0"
                  >
                    {trimmed.slice(3)}
                  </h2>
                );
              }

              if (trimmed.startsWith("### ")) {
                return (
                  <h3
                    key={index}
                    className="text-lg sm:text-xl font-semibold text-foreground mb-2 mt-6"
                  >
                    {trimmed.slice(4)}
                  </h3>
                );
              }

              if (trimmed.startsWith("```")) {
                const lines = trimmed.split("\n");
                const lang = lines[0]?.slice(3) ?? "";
                const code = lines.slice(1, -1).join("\n");
                return (
                  <div key={index} className="my-6">
                    {lang && (
                      <div className="font-mono text-[10px] text-muted uppercase tracking-wide mb-2">
                        {lang}
                      </div>
                    )}
                    <pre className="bg-card-bg border border-border rounded-lg p-4 overflow-x-auto font-mono text-sm">
                      <code>{code}</code>
                    </pre>
                  </div>
                );
              }

              if (trimmed.startsWith("- ") || trimmed.startsWith("1. ")) {
                const items = trimmed.split("\n");
                const isOrdered = trimmed.startsWith("1. ");
                const ListTag = isOrdered ? "ol" : "ul";
                return (
                  <ListTag
                    key={index}
                    className={`${isOrdered ? "list-decimal" : "list-disc"} list-inside space-y-2 mb-4 text-muted`}
                  >
                    {items.map((item, itemIndex) => (
                      <li key={itemIndex} className="leading-relaxed">
                        {item.replace(/^[-\d.]+\s+/, "")}
                      </li>
                    ))}
                  </ListTag>
                );
              }

              if (trimmed) {
                return (
                  <p key={index} className="text-muted leading-relaxed mb-4">
                    {trimmed}
                  </p>
                );
              }

              return null;
            })}
          </article>
        </section>

        <SectionDivider />

        {/* Related Posts Section */}
        <section className="py-8 sm:py-12 lg:px-[39px]">
          <SectionLabel>Related Posts</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.slug}
                href={`/blog/${relatedPost.slug}`}
                className="group block p-4 sm:p-6 bg-card-bg border border-border rounded-lg hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <time
                    dateTime={relatedPost.date}
                    className="font-mono text-[10px] text-muted uppercase tracking-wide"
                  >
                    {formatDate(relatedPost.date)}
                  </time>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {relatedPost.title}
                </h3>
                <p className="text-sm text-muted line-clamp-2">
                  {relatedPost.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm text-accent mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  Read more
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* Footer */}
        <footer className="py-6 sm:py-8 flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-[13px] text-muted">
          <Link
            href="https://recursive.ac/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted no-underline transition-colors duration-200 hover:text-foreground"
          >
            © 2026 Recursive Labs
          </Link>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                {...(link.external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="text-muted no-underline transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
