import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Construction, Github } from "lucide-react";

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
            <Github className="h-5 w-5 text-muted group-hover:text-accent transition-colors" />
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
