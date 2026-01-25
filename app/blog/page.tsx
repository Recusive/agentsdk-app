import type { Metadata } from 'next';
import Link from 'next/link';
import { Header, SectionLabel, SectionDivider } from '@/app/_shared/layout';
import { FadeIn } from '@/app/_shared/animation';
import { BlogList } from './_components';
import { getAllPosts } from './_lib';

const asciiBlog = `██████╗ ██╗      ██████╗  ██████╗
██╔══██╗██║     ██╔═══██╗██╔════╝
██████╔╝██║     ██║   ██║██║  ███╗
██╔══██╗██║     ██║   ██║██║   ██║
██████╔╝███████╗╚██████╔╝╚██████╔╝
╚═════╝ ╚══════╝ ╚═════╝  ╚═════╝ `;

export const metadata: Metadata = {
  title: 'Blog',
  description: 'News, updates, and insights about AgentSDK and the AI agents ecosystem.',
  openGraph: {
    title: 'Blog | Agents SDK',
    description: 'News, updates, and insights about AgentSDK and the AI agents ecosystem.',
    images: [
      {
        url: '/og-blog.png',
        width: 1200,
        height: 630,
        alt: 'Agents SDK Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Agents SDK',
    description: 'News, updates, and insights about AgentSDK and the AI agents ecosystem.',
    images: ['/og-blog.png'],
  },
};

const footerLinks = [
  { label: 'Docs', href: '/docs' },
  { label: 'crates.io', href: 'https://crates.io/crates/agents-sdk', external: true },
  { label: 'GitHub', href: 'https://github.com/Recusive/agentsdk', external: true },
  { label: 'Discord', href: 'https://discord.gg/recursive-labs', external: true },
];

export default function BlogPage(): React.JSX.Element {
  const blogPosts = getAllPosts();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="relative max-w-[1000px] w-full mx-auto px-4 sm:px-6 lg:px-[10px] lg:border-x lg:border-border flex-1 flex flex-col">
        {/* Blog Header Section */}
        <section className="py-8 sm:py-12 lg:py-16 lg:px-[39px]">
          <FadeIn>
            {/* ASCII Art - Desktop */}
            <div className="hidden sm:block">
              <div className="font-mono text-[10px] sm:text-[11px] leading-[1.15] tracking-[-0.5px] whitespace-pre select-none relative mb-4">
                <span className="text-muted opacity-40">{asciiBlog}</span>
                <span className="absolute top-0 left-0 text-foreground">{asciiBlog}</span>
              </div>
            </div>
            {/* Mobile fallback */}
            <h1 className="sm:hidden text-3xl font-semibold tracking-tight text-foreground mb-4">
              Blog
            </h1>
          </FadeIn>
          <FadeIn delay={50}>
            <p className="font-mono text-[13px] uppercase tracking-[1px] text-accent font-medium mb-4">
              Latest Updates
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="text-base sm:text-lg text-muted max-w-2xl">
              News, tutorials, and insights about AgentSDK and building AI agents in Rust.
            </p>
          </FadeIn>
        </section>

        <SectionDivider />

        {/* Blog Posts - each post is its own section */}
        <BlogList posts={blogPosts} />

        <SectionDivider />

        {/* CTA Section */}
        <section className="py-12 sm:py-16 lg:py-20 lg:px-[39px] text-center">
          <FadeIn>
            <SectionLabel>Stay Updated</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-4">
              More Coming Soon
            </h2>
            <p className="text-base sm:text-lg text-muted max-w-xl mx-auto mb-8">
              We&apos;re just getting started. Sign up to get notified when we publish new articles,
              tutorials, and release notes.
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="flex-1 px-4 py-3 bg-card-bg border border-border rounded-lg font-mono text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-accent text-accent-foreground font-mono text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </FadeIn>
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
                {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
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
