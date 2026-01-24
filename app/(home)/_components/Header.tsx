'use client';

import Link from 'next/link';
import { Hexagon } from 'lucide-react';
import { ThemeToggle } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { navLinks } from '../_lib/data';

export function Header(): React.JSX.Element {
  return (
    <header className="sticky top-0 bg-background z-50">
      <div className="max-w-[1000px] mx-auto px-[10px] border-x border-border">
        <div className="py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 font-mono text-sm text-muted">
            <Hexagon className="h-[18px] w-[18px] text-accent" />
            <span>/</span>
            <span className="text-foreground">agents-sdk</span>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-6">
            <nav className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  className="text-muted text-sm hover:text-foreground transition-colors duration-200"
                >
                  {link}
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
