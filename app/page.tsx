import { ArrowRight, Copy, Github, Moon, Sun } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "/docs", label: "Docs" },
  { href: "/blog", label: "Blog" },
  { href: "https://crates.io/crates/agents-sdk", label: "crates.io", external: true },
  { href: "https://github.com/recursive-labs/agents-sdk", label: "GitHub", external: true },
] as const;

interface NavLinkProps {
  href: string;
  label: string;
  external?: boolean;
}

function NavLink({ href, label, external }: NavLinkProps): React.JSX.Element {
  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={href}
      className="text-muted hover:text-foreground text-sm transition-colors"
      {...linkProps}
    >
      {label}
    </Link>
  );
}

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
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 dark:hidden" />
            <Moon className="hidden h-4 w-4 dark:block" />
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero(): React.JSX.Element {
  return (
    <section className="grid grid-cols-[auto_1fr] gap-12 py-16 lg:py-20 items-start">
      <div className="hidden lg:block">
        <pre className="font-mono text-[11px] leading-[1.15] tracking-tighter select-none">
          <span className="text-muted/40">{`█████╗  ██████╗ ███████╗███╗   ██╗████████╗███████╗
██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝██╔════╝
███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   ███████╗
██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   ╚════██║
██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   ███████║
╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝`}</span>
        </pre>
        <p className="font-mono text-xs uppercase tracking-widest text-accent mt-4 font-medium">
          A Rust SDK for AI Agents
        </p>
      </div>

      <div className="pt-2">
        <h1 className="text-2xl lg:text-[26px] leading-relaxed text-foreground-secondary tracking-tight max-w-xl">
          <strong className="text-foreground font-semibold">
            Type-safe, async-first primitives
          </strong>{" "}
          for building production AI agents. Orchestrate models, define tools,
          and manage state with zero runtime overhead.
        </h1>
      </div>
    </section>
  );
}

function InstallCommand(): React.JSX.Element {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-card-bg px-5 py-3.5 max-w-sm">
      <code className="font-mono text-sm text-foreground">
        <span className="text-muted">$</span> cargo add{" "}
        <span className="text-accent">agents-sdk</span>
      </code>
      <button
        type="button"
        className="text-muted hover:text-brand-olive transition-colors p-1"
        aria-label="Copy to clipboard"
      >
        <Copy className="h-4 w-4" />
      </button>
    </div>
  );
}

const providers = [
  "OpenAI",
  "Anthropic",
  "Gemini",
  "Ollama",
  "Groq",
  "Mistral",
  "Local",
] as const;

function Providers(): React.JSX.Element {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
      <div className="flex gap-4 overflow-x-auto scrollbar-hide py-1">
        {providers.map((provider) => (
          <div
            key={provider}
            className="flex h-[72px] w-[72px] flex-shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-card-bg font-mono text-[10px] text-muted transition-all hover:border-accent/50 hover:text-foreground cursor-pointer"
          >
            <div className="h-7 w-7 rounded-full bg-muted/20" />
            {provider}
          </div>
        ))}
      </div>
    </div>
  );
}

function InstallSection(): React.JSX.Element {
  return (
    <section className="grid grid-cols-1 gap-16 border-b border-border py-12 lg:grid-cols-2">
      <div>
        <p className="section-label mb-4">Add to Cargo.toml</p>
        <InstallCommand />
      </div>
      <div>
        <p className="section-label mb-4">Works with these providers</p>
        <Providers />
      </div>
    </section>
  );
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: "⚡",
    title: "Zero-Cost Abstractions",
    description:
      "Compile-time checked agent definitions. No reflection, no runtime overhead. Pure Rust performance.",
  },
  {
    icon: "🔀",
    title: "Multi-Model Routing",
    description:
      "Route tasks across providers with automatic fallbacks. Cost and latency-aware scheduling built in.",
  },
  {
    icon: "🛠️",
    title: "Type-Safe Tools",
    description:
      "Derive macros for tool schemas. Full serde integration with automatic validation.",
  },
  {
    icon: "📊",
    title: "Tracing Integration",
    description:
      "First-class tracing support. Export to OpenTelemetry, Jaeger, or any tracing subscriber.",
  },
  {
    icon: "🔄",
    title: "Async Streams",
    description:
      "Native async/await with tokio. Stream responses, handle backpressure, cancel anytime.",
  },
  {
    icon: "🔒",
    title: "Memory Safe",
    description:
      "Rust's guarantees extend to your agents. No data races, no null pointers, no surprises.",
  },
];

function FeaturesSection(): React.JSX.Element {
  return (
    <section className="border-b border-border py-16">
      <p className="section-label mb-8">Why agents-sdk</p>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-background p-8 transition-colors hover:bg-background-secondary/50"
          >
            <div className="text-2xl mb-4">{feature.icon}</div>
            <h3 className="font-mono text-sm font-medium text-foreground mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTASection(): React.JSX.Element {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-semibold tracking-tight text-foreground mb-4">
        Start building agents
      </h2>
      <p className="text-lg text-muted mb-8 max-w-md mx-auto">
        Read the docs, explore examples, or dive straight into the code.
      </p>
      <div className="flex items-center justify-center gap-4">
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 font-mono text-sm text-white transition-colors hover:bg-accent/90"
        >
          Get Started
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="https://github.com/recursive-labs/agents-sdk"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-7 py-3.5 font-mono text-sm text-foreground transition-colors hover:bg-background-secondary"
        >
          <Github className="h-4 w-4" />
          View on GitHub
        </Link>
      </div>
    </section>
  );
}

const footerLinks = ["Docs", "crates.io", "GitHub", "Discord"] as const;

function Footer(): React.JSX.Element {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
        <p className="text-sm text-muted">© 2026 Recursive Labs</p>
        <nav className="flex gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link}
              href="#"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              {link}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default function HomePage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-8">
        <Hero />
        <InstallSection />
        <FeaturesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
