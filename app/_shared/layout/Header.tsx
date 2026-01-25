'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/app/_shared/theme';
import { OrbitLogo } from '@/app/_shared/branding';
import { SectionDivider } from './section-divider';

const pageNames: Record<string, string> = {
  '/blog': 'Blog',
  '/docs': 'Docs',
};

interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

const navLinks: NavLink[] = [
  { label: 'Docs', href: '/docs' },
  { label: 'Blog', href: '/blog' },
  { label: 'crates.io', href: 'https://crates.io/crates/agents-sdk', external: true },
  { label: 'GitHub', href: 'https://github.com/Recusive/agentsdk', external: true },
];

export function Header(): React.JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Get current page name from pathname (e.g., /blog -> "Blog")
  const currentPage = pageNames[pathname] ?? null;

  return (
    <header className="sticky top-0 bg-background z-50">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-[10px] lg:border-x lg:border-border">
        <div className="animate-in fade-in duration-500 fill-mode-forwards py-3 sm:py-4 flex justify-between items-center">
          {/* Logo + Breadcrumb */}
          <div className="flex items-center gap-2 font-mono text-sm text-muted">
            <Link
              href="/"
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <OrbitLogo className="h-7 w-7 sm:h-[32px] sm:w-[32px] text-accent" />
              <span>/</span>
              <span className="text-foreground">AGENTS-SDK</span>
            </Link>
            {currentPage && (
              <>
                <span>/</span>
                <span className="text-foreground">{currentPage}</span>
              </>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="text-muted text-sm hover:text-foreground transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button + Theme Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
              }}
              className="p-2 text-muted hover:text-foreground transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  onClick={() => {
                    setMobileMenuOpen(false);
                  }}
                  className="text-muted text-sm hover:text-foreground transition-colors duration-200 py-2"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}

        <SectionDivider />
      </div>
    </header>
  );
}
