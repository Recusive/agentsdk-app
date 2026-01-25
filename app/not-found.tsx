'use client';

import Link from 'next/link';
import { Home, BookOpen, ArrowLeft } from 'lucide-react';
import { OrbitLogo } from '@/app/_shared/branding';

export default function NotFound(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Simple header */}
      <header className="border-b border-border">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-[10px] py-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-sm text-muted hover:text-foreground transition-colors w-fit"
          >
            <OrbitLogo className="h-7 w-7 text-accent" />
            <span>/</span>
            <span className="text-foreground">AGENTS-SDK</span>
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          {/* 404 indicator */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/10 mb-6">
              <span className="text-4xl font-mono font-bold text-accent">404</span>
            </div>
            <h1 className="text-3xl font-semibold text-foreground mb-3">
              Page not found
            </h1>
            <p className="text-muted leading-relaxed">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
              Let&apos;s get you back on track.
            </p>
          </div>

          {/* Navigation options */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg
                bg-accent text-accent-foreground font-medium text-sm
                hover:bg-accent/90 transition-colors"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Go home
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg
                border border-border bg-background text-foreground font-medium text-sm
                hover:bg-card-bg hover:border-accent/50 transition-colors"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              View docs
            </Link>
          </div>

          {/* Back link */}
          <div className="mt-8">
            <button
              type="button"
              onClick={() => { if (typeof window !== 'undefined') window.history.back(); }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-muted hover:text-foreground hover:bg-card-bg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Go back
            </button>
          </div>
        </div>
      </main>

      {/* Footer decoration */}
      <footer className="border-t border-border py-6">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-[10px]">
          <p className="text-center text-xs text-muted font-mono">
            AGENTS-SDK • Recursive Labs
          </p>
        </div>
      </footer>
    </div>
  );
}
