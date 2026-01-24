'use client';

import Link from 'next/link';
import { ThemeToggle, OrbitLogo } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { navLinks } from '../_lib/data';

export function Header(): React.JSX.Element {
  return (
    <header className="sticky top-0 bg-background z-50">
      <div className="max-w-[1000px] mx-auto px-[10px] border-x border-border">
        <div className="py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 font-mono text-sm text-muted">
            <OrbitLogo className="h-[32px] w-[32px] text-accent" />
            <span>/</span>
            <span className="text-foreground">AGENTS-SDK</span>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-6">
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
        </div>
        <SectionDivider />
      </div>
    </header>
  );
}
