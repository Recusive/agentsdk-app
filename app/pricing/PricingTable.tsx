import { Check } from "lucide-react";
import Link from "next/link";

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  highlighted?: boolean;
}

const tiers: PricingTier[] = [
  {
    name: "Open Source",
    price: "Free",
    description: "The core SDK is completely free and open source under MIT license.",
    features: [
      "Full SDK functionality",
      "All provider integrations",
      "Community support via GitHub",
      "MIT licensed",
      "Self-hosted",
    ],
    cta: "Get Started",
    ctaHref: "https://github.com/recursive-labs/agents-sdk",
  },
  {
    name: "Pro",
    price: "$49",
    description: "Enhanced tooling and support for production deployments.",
    features: [
      "Everything in Open Source",
      "Priority GitHub issues",
      "Private Discord channel",
      "Architecture reviews",
      "Migration assistance",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    ctaHref: "mailto:sales@recursivelabs.dev",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Dedicated support and custom development for large teams.",
    features: [
      "Everything in Pro",
      "Dedicated support engineer",
      "Custom feature development",
      "SLA guarantees",
      "On-call support",
      "Training sessions",
    ],
    cta: "Contact Sales",
    ctaHref: "mailto:enterprise@recursivelabs.dev",
  },
];

interface PricingCardProps {
  tier: PricingTier;
}

function PricingCard({ tier }: PricingCardProps): React.JSX.Element {
  const isHighlighted = tier.highlighted === true;

  return (
    <div
      className={`relative rounded-xl border p-8 ${
        isHighlighted
          ? "border-accent bg-accent/5"
          : "border-border bg-card-bg"
      }`}
    >
      {isHighlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-mono text-sm uppercase tracking-widest text-muted mb-2">
          {tier.name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-semibold text-foreground">
            {tier.price}
          </span>
          {tier.price !== "Free" && tier.price !== "Custom" && (
            <span className="text-muted">/month</span>
          )}
        </div>
        <p className="text-sm text-muted mt-2">{tier.description}</p>
      </div>

      <ul className="space-y-3 mb-8">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <Check className="h-4 w-4 text-brand-olive flex-shrink-0 mt-0.5" />
            <span className="text-foreground-secondary">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={tier.ctaHref}
        target={tier.ctaHref.startsWith("http") || tier.ctaHref.startsWith("mailto") ? "_blank" : undefined}
        rel={tier.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
        className={`block w-full rounded-lg py-3 text-center font-mono text-sm transition-colors ${
          isHighlighted
            ? "bg-accent text-white hover:bg-accent/90"
            : "border border-border text-foreground hover:bg-background-secondary"
        }`}
      >
        {tier.cta}
      </Link>
    </div>
  );
}

export function PricingTable(): React.JSX.Element {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tiers.map((tier) => (
        <PricingCard key={tier.name} tier={tier} />
      ))}
    </div>
  );
}
