import Link from "next/link";

interface DocsLayoutProps {
  children: React.ReactNode;
}

const sidebarLinks = [
  {
    title: "Getting Started",
    items: [
      { href: "/docs", label: "Introduction" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/docs/quickstart", label: "Quick Start" },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      { href: "/docs/agents", label: "Agents" },
      { href: "/docs/tools", label: "Tools" },
      { href: "/docs/providers", label: "Providers" },
      { href: "/docs/memory", label: "Memory" },
    ],
  },
  {
    title: "Advanced",
    items: [
      { href: "/docs/routing", label: "Multi-Model Routing" },
      { href: "/docs/streaming", label: "Streaming" },
      { href: "/docs/tracing", label: "Observability" },
    ],
  },
] as const;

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
          <Link href="/docs" className="text-foreground text-sm transition-colors">
            Docs
          </Link>
          <Link href="/blog" className="text-muted hover:text-foreground text-sm transition-colors">
            Blog
          </Link>
          <Link href="/pricing" className="text-muted hover:text-foreground text-sm transition-colors">
            Pricing
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Sidebar(): React.JSX.Element {
  return (
    <aside className="w-64 flex-shrink-0 border-r border-border">
      <nav className="sticky top-[73px] p-6 space-y-8">
        {sidebarLinks.map((section) => (
          <div key={section.title}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-foreground font-medium mb-3">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-1.5 text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default function DocsLayout({ children }: DocsLayoutProps): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <div className="mx-auto max-w-7xl flex">
        <Sidebar />
        <main className="flex-1 px-12 py-12">{children}</main>
      </div>
    </div>
  );
}
