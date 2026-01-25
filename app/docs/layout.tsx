"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { OrbitLogo } from "@/app/_shared/branding";
import { ThemeToggle } from "@/app/_shared/theme";
import { TableOfContents } from "./_components";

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

interface NavLinkItem {
  label: string;
  href: string;
  active?: boolean;
}

const navLinks: NavLinkItem[] = [
  { label: "Guide", href: "/docs", active: true },
  { label: "API Reference", href: "/docs/api" },
  { label: "Blog", href: "/blog" },
];

function Header(): React.JSX.Element {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 flex-none border-b border-border bg-background flex items-center justify-between px-4 md:px-6">
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-2 font-mono text-sm text-muted hover:text-foreground transition-colors"
        aria-label="AgentSDK Docs Home"
      >
        <OrbitLogo className="h-6 w-6 md:h-7 md:w-7 text-accent" />
        <span>/</span>
        <span className="text-foreground">AGENTS-SDK</span>
        <span>/</span>
        <span className="text-foreground">Docs</span>
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden lg:block h-full">
        <ul className="h-full flex text-sm gap-x-2 items-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`
                  group relative flex items-center justify-center gap-1 text-center
                  px-3 py-1.5 rounded-full transition-colors duration-200
                  ${link.active
                    ? "text-foreground bg-card-bg"
                    : "text-muted hover:bg-card-bg hover:text-foreground"
                  }
                `}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/Recusive/agentsdk"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center gap-1 text-center px-3 py-1.5 rounded-full transition-colors duration-200 text-muted hover:bg-card-bg hover:text-foreground"
            >
              GitHub
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-60"
                aria-hidden="true"
              >
                <path d="M14.4999 5.00017C14.776 5.00017 14.9999 5.22403 14.9999 5.50017V12.5002C14.9998 12.7762 14.7759 13.0002 14.4999 13.0002C14.2239 13.0001 14 12.7762 13.9999 12.5002V6.7072L5.85338 14.8537C5.6581 15.0488 5.34155 15.0489 5.14635 14.8537C4.95116 14.6585 4.95127 14.3419 5.14635 14.1467L13.2928 6.00017H7.49986C7.22387 6.00006 6.99995 5.77617 6.99986 5.50017C6.99986 5.22409 7.22381 5.00028 7.49986 5.00017H14.4999Z" />
              </svg>
            </a>
          </li>
        </ul>
      </nav>

      {/* Right side controls */}
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}

function SearchBar(): React.JSX.Element {
  return (
    <div className="px-3 pt-4 pb-2">
      <button
        type="button"
        className="relative w-full group cursor-pointer"
        aria-label="Search documentation"
      >
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="h-4 w-4 text-muted" aria-hidden="true" />
        </div>
        <div className="w-full pl-9 pr-12 py-2 text-sm text-left bg-card-bg border border-border rounded-lg text-muted transition-all hover:border-accent/50 hover:bg-background select-none">
          Search...
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <span className="text-xs text-muted font-mono">⌘K</span>
        </div>
      </button>
    </div>
  );
}

function NavLink({ href, label, isActive }: { href: string; label: string; isActive: boolean }): React.JSX.Element {
  return (
    <Link
      href={href}
      className={`
        h-8 px-3 flex items-center text-sm rounded-lg transition-colors duration-200
        ${isActive
          ? "text-foreground bg-accent/10 font-medium"
          : "text-muted hover:text-foreground hover:bg-card-bg"
        }
      `}
      data-selected={isActive || undefined}
    >
      <span className="truncate">{label}</span>
    </Link>
  );
}

function Sidebar(): React.JSX.Element {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 flex-none border-r border-border fixed top-14 bottom-0 z-40 bg-background">
      <SearchBar />

      <div className="flex-1 overflow-y-auto pt-2 pb-6 scrollbar-themed">
        <div className="flex flex-col gap-6 px-3">
          {sidebarLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm text-foreground font-semibold h-8 flex items-center px-3 mb-1">
                {section.title}
              </h3>
              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    isActive={pathname === item.href}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex-none border-t border-border p-3">
        <a
          href="https://github.com/Recusive/agentsdk"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted hover:text-foreground hover:bg-card-bg transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          <span className="text-sm">GitHub</span>
        </a>
      </div>
    </aside>
  );
}

export default function DocsLayout({ children }: DocsLayoutProps): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      {/* Content area with top padding for fixed header */}
      <div className="flex pt-14">
        <Sidebar />
        {/* Spacer for fixed sidebar */}
        <div className="hidden lg:block w-64 flex-none" />

        {/* Main content area with ToC */}
        <div className="flex-1 min-w-0 flex justify-center">
          <main className="flex-1 max-w-4xl min-w-0 overflow-x-hidden px-6 py-8 lg:px-8 lg:py-10">
            <article>
              {children}
            </article>
          </main>

          {/* Table of Contents - right side */}
          <TableOfContents />
        </div>
      </div>
    </div>
  );
}
