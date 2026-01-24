import type { Metadata } from "next";
import Link from "next/link";

import { PricingTable } from "./PricingTable";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "AgentSDK pricing. The core SDK is free and open source. Pro and Enterprise tiers available for teams needing enhanced support.",
};

function Header(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm">
          <span className="text-accent text-lg">⬡</span>
          <span className="text-muted">/</span>
          <span className="text-foreground">agents-sdk</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/docs" className="text-muted hover:text-foreground text-sm transition-colors">
            Docs
          </Link>
          <Link href="/blog" className="text-muted hover:text-foreground text-sm transition-colors">
            Blog
          </Link>
          <Link href="/pricing" className="text-foreground text-sm transition-colors">
            Pricing
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function PricingPage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-6xl px-8 py-16">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Pricing</p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            The core SDK is free and open source forever. Paid tiers offer enhanced
            support for production deployments and enterprise teams.
          </p>
        </div>

        <PricingTable />

        <div className="mt-16 text-center">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Have questions?
          </h2>
          <p className="text-muted mb-6">
            Reach out to our team for custom solutions or volume pricing.
          </p>
          <Link
            href="mailto:hello@recursivelabs.dev"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-mono text-sm text-foreground transition-colors hover:bg-background-secondary"
          >
            Contact Us
          </Link>
        </div>
      </main>
    </div>
  );
}
