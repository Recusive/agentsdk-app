import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Construction } from "lucide-react";

function GitHubIcon({ className }: { className?: string }): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Learn how to build AI agents with AgentSDK. Type-safe, async-first primitives for Rust.",
};

export default function DocsPage(): React.JSX.Element {
  return (
    <div className="max-w-3xl">
      <div className="mb-12">
        <p className="section-label mb-4">Documentation</p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-4">
          Under Construction
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          We&apos;re actively working on comprehensive documentation for AgentSDK.
          In the meantime, check out the resources below to get started.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card-bg p-8 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Construction className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Documentation Coming Soon
            </h2>
            <p className="text-sm text-muted">
              Expected completion: February 2026
            </p>
          </div>
        </div>

        <div className="space-y-3 text-sm text-foreground-secondary">
          <p>The documentation will include:</p>
          <ul className="list-disc list-inside space-y-1 text-muted">
            <li>Complete API reference with examples</li>
            <li>Step-by-step tutorials for common use cases</li>
            <li>Architecture deep dives</li>
            <li>Best practices and patterns</li>
            <li>Migration guides from other frameworks</li>
          </ul>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="https://github.com/recursive-labs/agents-sdk"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
        >
          <div className="flex items-center gap-3 mb-3">
            <GitHubIcon className="h-5 w-5 text-muted group-hover:text-accent transition-colors" />
            <h3 className="font-semibold text-foreground">GitHub Repository</h3>
          </div>
          <p className="text-sm text-muted mb-4">
            Browse the source code, examples, and README for the most up-to-date
            information.
          </p>
          <span className="inline-flex items-center gap-1 text-sm text-accent">
            View Repository
            <ArrowRight className="h-3 w-3" />
          </span>
        </Link>

        <Link
          href="https://docs.rs/agents-sdk"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-muted group-hover:text-accent transition-colors text-lg">
              📚
            </span>
            <h3 className="font-semibold text-foreground">API Reference</h3>
          </div>
          <p className="text-sm text-muted mb-4">
            Auto-generated API documentation from the Rust source code on docs.rs.
          </p>
          <span className="inline-flex items-center gap-1 text-sm text-accent">
            View on docs.rs
            <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>

      <div className="mt-12 pt-8 border-t border-border">
        <h3 className="font-semibold text-foreground mb-4">Quick Start</h3>
        <div className="rounded-lg bg-card-bg border border-border p-4 font-mono text-sm">
          <div className="text-muted mb-2"># Add to Cargo.toml</div>
          <div className="text-foreground">
            <span className="text-muted">$</span> cargo add{" "}
            <span className="text-accent">agents-sdk</span>
          </div>
        </div>

        <p className="text-sm text-muted mt-4">
          For more detailed examples, check out the{" "}
          <Link href="/blog/introducing-agents-sdk" className="text-accent hover:text-accent/80 transition-colors">
            introductory blog post
          </Link>{" "}
          or browse the{" "}
          <Link
            href="https://github.com/recursive-labs/agents-sdk/tree/main/examples"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent/80 transition-colors"
          >
            examples directory
          </Link>{" "}
          on GitHub.
        </p>
      </div>
    </div>
  );
}
