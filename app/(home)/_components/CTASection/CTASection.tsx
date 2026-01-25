import Link from 'next/link';
import { ArrowRight, BookOpen, Code2 } from 'lucide-react';
import { SectionLabel } from '@/app/_shared/layout';
import { FadeIn } from '@/app/_shared/animation';

function GitHubIcon({ className }: { className?: string }): React.JSX.Element {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

interface CTACardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  accent?: boolean;
}

function CTACard({ icon, title, description, href, accent }: CTACardProps): React.JSX.Element {
  return (
    <Link
      href={href}
      className="group relative flex flex-col p-4 sm:p-6 rounded-xl border border-border bg-background transition-all duration-300 hover:bg-card-bg hover:border-accent/40 sm:hover:scale-[1.02]"
    >
      {/* Accent gradient overlay on hover */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: accent
            ? 'linear-gradient(135deg, rgba(224, 122, 107, 0.08) 0%, transparent 60%)'
            : 'linear-gradient(135deg, rgba(196, 169, 139, 0.06) 0%, transparent 60%)',
        }}
      />

      {/* Icon */}
      <div
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 transition-colors duration-300"
        style={{
          background: accent ? 'rgba(224, 122, 107, 0.12)' : 'rgba(196, 169, 139, 0.12)',
          color: accent ? 'var(--accent)' : 'var(--muted)',
        }}
      >
        {icon}
      </div>

      {/* Content */}
      <h3 className="font-mono text-sm font-medium text-foreground mb-2 flex items-center gap-2">
        {title}
        <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent" aria-hidden="true" />
      </h3>
      <p className="text-sm text-muted leading-relaxed">
        {description}
      </p>
    </Link>
  );
}

export function CTASection(): React.JSX.Element {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto">
        <FadeIn>
          <SectionLabel>Get Started</SectionLabel>

          {/* Header */}
          <div className="mt-4 sm:mt-6 mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Start building with{' '}
              <span className="text-accent">Agents SDK</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-muted mt-2 sm:mt-3 max-w-[460px]">
              Everything you need to build, test, and deploy AI agents with Rust.
            </p>
          </div>
        </FadeIn>

        {/* CTA Cards Grid */}
        <FadeIn delay={100}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <CTACard
              icon={<BookOpen className="h-5 w-5" />}
              title="Documentation"
              description="Comprehensive guides, API reference, and best practices for building agents."
              href="/docs"
              accent
            />
            <CTACard
              icon={<Code2 className="h-5 w-5" />}
              title="Examples"
              description="Ready-to-run examples from simple chatbots to complex multi-agent systems."
              href="/docs/examples"
            />
            <CTACard
              icon={<GitHubIcon className="h-5 w-5" />}
              title="GitHub"
              description="View the source, report issues, and contribute to the project."
              href="https://github.com/Recusive/agentsdk"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
