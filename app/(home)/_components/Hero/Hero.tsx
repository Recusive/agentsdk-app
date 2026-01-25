'use client';

import { useState, useEffect } from 'react';
import { Terminal, TypingAnimation, AnimatedSpan } from '@/app/_shared/code';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/_shared/navigation';

const asciiAgents = ` █████╗  ██████╗ ███████╗███╗   ██╗████████╗███████╗
██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝██╔════╝
███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   ███████╗
██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   ╚════██║
██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   ███████║
╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝`;

const asciiSdk = `███████╗██████╗ ██╗  ██╗
██╔════╝██╔══██╗██║ ██╔╝
███████╗██║  ██║█████╔╝
╚════██║██║  ██║██╔═██╗
███████║██████╔╝██║  ██╗
╚══════╝╚═════╝ ╚═╝  ╚═╝`;

// Combined single-line ASCII for mobile (AGENTS + SDK side by side)
const asciiCombined = ` █████╗  ██████╗ ███████╗███╗   ██╗████████╗███████╗    ███████╗██████╗ ██╗  ██╗
██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝██╔════╝    ██╔════╝██╔══██╗██║ ██╔╝
███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   ███████╗    ███████╗██║  ██║█████╔╝
██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   ╚════██║    ╚════██║██║  ██║██╔═██╗
██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   ███████║    ███████║██████╔╝██║  ██╗
╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝    ╚══════╝╚═════╝ ╚═╝  ╚═╝`;

/**
 * Smooth ease-out curve for gentle deceleration
 * Reference: Animation best practices guide
 */
const SMOOTH_EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

/** Helper to create transition style with proper easing */
function createTransition(duration: number, delay = 0): React.CSSProperties {
  return {
    transition: `opacity ${String(duration)}ms ${SMOOTH_EASE_OUT} ${String(delay)}ms, transform ${String(duration)}ms ${SMOOTH_EASE_OUT} ${String(delay)}ms`,
  };
}

/** Check if user prefers reduced motion (SSR-safe) */
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Hero(): React.JSX.Element {
  // Initialize with reduced motion preference to avoid flash
  const [mounted, setMounted] = useState(() => prefersReducedMotion());

  useEffect(() => {
    // If reduced motion is preferred, already mounted from initial state
    if (prefersReducedMotion()) {
      return;
    }

    // Small delay to ensure browser paints initial state before animating
    const timer = setTimeout(() => {
      setMounted(true);
    }, 50);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto flex flex-col lg:grid lg:grid-cols-[auto_1fr] gap-6 lg:gap-12 items-start">
        {/* ASCII Art Logo - hidden on mobile */}
        <div className="hidden lg:block">
          {/* AGENTS ASCII Art */}
          <div
            className="font-mono text-[11px] leading-[1.15] tracking-[-0.5px] whitespace-pre select-none relative"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'none' : 'translateY(16px)',
              ...createTransition(300),
            }}
          >
            {/* Shadow layer */}
            <span className="text-muted opacity-40">{asciiAgents}</span>
            {/* Foreground layer */}
            <span className="absolute top-0 left-0 text-foreground">{asciiAgents}</span>
          </div>
          {/* SDK ASCII Art */}
          <div
            className="font-mono text-[11px] leading-[1.15] tracking-[-0.5px] whitespace-pre select-none relative mt-1"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'none' : 'translateY(16px)',
              ...createTransition(300, 100),
            }}
          >
            <span className="text-muted opacity-40">{asciiSdk}</span>
            <span className="absolute top-0 left-0 text-foreground">{asciiSdk}</span>
          </div>
          {/* Tagline */}
          <p
            className="font-mono text-[13px] uppercase tracking-[1px] text-accent mt-4 font-medium"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'none' : 'translateY(12px)',
              ...createTransition(250, 200),
            }}
          >
            A Rust SDK for AI Agents
          </p>
        </div>

        {/* Mobile/Tablet: Combined single-line ASCII (AGENTS SDK side by side) */}
        <div className="lg:hidden w-full overflow-x-auto">
          <div
            className="font-mono text-[5.5px] sm:text-[7px] md:text-[9px] leading-[1.15] tracking-[-0.5px] whitespace-pre select-none relative flex justify-center min-w-fit"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'none' : 'translateY(16px)',
              ...createTransition(300),
            }}
          >
            <span className="text-muted opacity-40">{asciiCombined}</span>
            <span className="absolute text-foreground">{asciiCombined}</span>
          </div>
          <p
            className="font-mono text-[10px] sm:text-xs uppercase tracking-[1px] text-accent mt-3 text-center font-medium"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'none' : 'translateY(12px)',
              ...createTransition(250, 150),
            }}
          >
            A Rust SDK for AI Agents
          </p>
        </div>

        {/* Terminal Demo with Tabs */}
        <div
          className="pt-2 flex flex-col items-center lg:items-end w-full"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'none' : 'translateY(20px)',
            ...createTransition(300, 150),
          }}
        >
          <Tabs defaultValue="install" className="w-full max-w-[500px]">
            <TabsList variant="line" className="w-full justify-start overflow-x-auto">
              <TabsTrigger value="install">Install</TabsTrigger>
              <TabsTrigger value="crates">Crates</TabsTrigger>
              <TabsTrigger value="tools">Tools</TabsTrigger>
              <TabsTrigger value="auth">Auth Flow</TabsTrigger>
            </TabsList>

            <TabsContent value="install">
              <Terminal className="w-full" sequence={true}>
                <TypingAnimation className="text-muted">$ cargo add agentsdk</TypingAnimation>
                <AnimatedSpan className="text-accent"> Updating crates.io index</AnimatedSpan>
                <AnimatedSpan className="text-foreground"> Adding agentsdk v0.1.0</AnimatedSpan>
                <AnimatedSpan className="text-muted"> Compiling agentsdk v0.1.0</AnimatedSpan>
                <AnimatedSpan className="text-accent"> Finished in 4.52s</AnimatedSpan>
              </Terminal>
            </TabsContent>

            <TabsContent value="crates">
              <Terminal className="w-full" sequence={true}>
                <TypingAnimation className="text-muted">$ cargo add agentsdk</TypingAnimation>
                <AnimatedSpan className="text-accent"> Updating crates.io index</AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Adding agentsdk v0.1.0 to dependencies
                </AnimatedSpan>
                <AnimatedSpan className="text-muted"> Features:</AnimatedSpan>
                <AnimatedSpan className="text-accent"> + anthropic</AnimatedSpan>
                <AnimatedSpan className="text-accent"> + openai</AnimatedSpan>
                <AnimatedSpan className="text-accent"> + mcp</AnimatedSpan>
                <AnimatedSpan className="text-accent"> + lsp</AnimatedSpan>
                <AnimatedSpan className="text-accent"> + tools</AnimatedSpan>
                <AnimatedSpan className="text-muted"> Fetching agentsdk v0.1.0</AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-core v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-bus v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-storage v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-project v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-config v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-permission v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-provider v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-session v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-tools v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-lsp v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-mcp v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  Downloaded orbit-server v0.1.0
                </AnimatedSpan>
                <AnimatedSpan className="text-muted">
                  {' '}
                  Downloaded 12 crates (2.4 MB) in 1.23s
                </AnimatedSpan>
                <AnimatedSpan className="text-muted"> Compiling agentsdk v0.1.0</AnimatedSpan>
                <AnimatedSpan className="text-accent"> Finished in 4.52s</AnimatedSpan>
              </Terminal>
            </TabsContent>

            <TabsContent value="tools">
              <Terminal className="w-full" sequence={true}>
                <TypingAnimation className="text-muted">$ agentsdk tools list</TypingAnimation>
                <AnimatedSpan className="text-accent">Available Tools:</AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  bash Execute shell commands with timeout & sandboxing
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  read Read files with line range support
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  write Create or overwrite files
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  edit Apply precise text replacements
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  glob Pattern-based file search (e.g., **/*.rs)
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  grep Regex content search with context
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  ls Directory listing with metadata
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  todo Track and manage tasks
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  ask Interactive user prompts
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  fetch HTTP GET/POST with streaming
                </AnimatedSpan>
                <AnimatedSpan className="text-accent">Registered: 10 tools</AnimatedSpan>
              </Terminal>
            </TabsContent>

            <TabsContent value="auth">
              <Terminal className="w-full" sequence={true}>
                <TypingAnimation className="text-muted">$ agentsdk auth status</TypingAnimation>
                <AnimatedSpan className="text-accent">Provider Status:</AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  ✓ anthropic claude-sonnet-4-20250514 (default)
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground"> ✓ openai gpt-4o</AnimatedSpan>
                <AnimatedSpan className="text-foreground">
                  {' '}
                  ✓ openrouter 200+ models available
                </AnimatedSpan>
                <AnimatedSpan className="text-foreground"> ✓ ollama 3 local models</AnimatedSpan>
                <AnimatedSpan className="text-muted"> ✗ azure not configured</AnimatedSpan>
                <AnimatedSpan className="text-accent">
                  Active: anthropic/claude-sonnet-4-20250514
                </AnimatedSpan>
              </Terminal>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
