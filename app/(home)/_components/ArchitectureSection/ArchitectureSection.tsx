'use client';

import { SectionLabel } from '@/app/_shared/layout';
import { FadeIn } from '@/app/_shared/animation';

// ============================================================================
// DATA
// ============================================================================

const layers = [
  {
    id: 'app',
    label: 'Your Application',
    description: 'Where agents-sdk integrates',
    color: 'var(--muted)',
    items: ['Tauri App', 'CLI Tool', 'Backend Service'],
  },
  {
    id: 'sdk',
    label: 'agents-sdk',
    description: 'Native Rust core',
    color: 'var(--accent)',
    badge: 'RUST',
    items: ['Agent Runtime', 'Tool Engine', 'Context Manager', 'Stream Processor'],
    highlight: true,
  },
  {
    id: 'tools',
    label: 'Native Tools',
    description: 'Built from scratch in Rust',
    color: 'var(--brand-heather)',
    items: ['Shell Executor', 'File Operations', 'Code Intelligence', 'Git Integration'],
  },
  {
    id: 'providers',
    label: 'Providers',
    description: 'Swappable LLM backends',
    color: 'var(--brand-olive)',
    items: ['Anthropic', 'OpenAI', 'Ollama', 'Custom'],
  },
];

// ============================================================================
// COMPONENTS
// ============================================================================

function VerticalConnector({ color, isLast }: { color: string; isLast: boolean }): React.JSX.Element | null {
  if (isLast) return null;

  return (
    <div className="relative z-10 flex items-center justify-center py-3 md:py-4">
      <div className="flex flex-col items-center gap-1">
        {/* Vertical line */}
        <div
          className="w-px h-4 md:h-5"
          style={{
            background: `linear-gradient(to bottom, ${color}, var(--border))`,
          }}
        />
        {/* Arrow */}
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          className="text-border"
        >
          <path
            d="M6 8L0.803848 0.5L11.1962 0.5L6 8Z"
            fill={color}
            fillOpacity="0.5"
          />
        </svg>
      </div>
    </div>
  );
}

function LayerCard({
  layer,
  index,
  isLast,
}: {
  layer: typeof layers[0];
  index: number;
  isLast: boolean;
}): React.JSX.Element {
  return (
    <>
      <div
        className={`
          relative group
          rounded-2xl overflow-hidden
          transition-all duration-300
          ${layer.highlight ? 'ring-1 ring-accent/30' : ''}
        `}
        style={{
          background: layer.highlight
            ? 'linear-gradient(135deg, rgba(224, 122, 107, 0.08) 0%, rgba(224, 122, 107, 0.02) 100%)'
            : 'var(--card-bg)',
        }}
      >
        {/* Accent line on left */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1"
          style={{ background: layer.color }}
        />

        <div className="p-4 md:p-5 pl-5 md:pl-6">
          {/* Header row */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-mono text-sm md:text-base font-semibold text-foreground">
                  {layer.label}
                </h3>
                {layer.badge && (
                  <span
                    className="font-mono text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded"
                    style={{
                      background: layer.color,
                      color: 'white',
                    }}
                  >
                    {layer.badge}
                  </span>
                )}
              </div>
              <p className="font-mono text-[11px] md:text-xs text-muted">
                {layer.description}
              </p>
            </div>

            {/* Layer number */}
            <div
              className="shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center font-mono text-xs md:text-sm font-bold"
              style={{
                background: `color-mix(in srgb, ${layer.color} 15%, transparent)`,
                color: layer.color,
              }}
            >
              {index + 1}
            </div>
          </div>

          {/* Items as inline tags */}
          <div className="flex flex-wrap gap-1.5 md:gap-2">
            {layer.items.map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center font-mono text-[10px] md:text-[11px] px-2.5 py-1.5 rounded-md transition-all duration-200 hover:scale-[1.02]"
                style={{
                  background: layer.highlight
                    ? `color-mix(in srgb, ${layer.color} 20%, transparent)`
                    : 'var(--background)',
                  border: `1px solid color-mix(in srgb, ${layer.color} 40%, transparent)`,
                  color: 'var(--foreground)',
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <VerticalConnector color={layer.color} isLast={isLast} />
    </>
  );
}

const competitors = [
  { name: 'Claude Code', lang: 'TS' },
  { name: 'Codex CLI', lang: 'TS' },
  { name: 'OpenCode', lang: 'TS' },
];

function CompetitorComparison(): React.JSX.Element {
  return (
    <div className="mt-8 md:mt-10 pt-6 border-t border-border/40">
      {/* Header with Rust badge */}
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-border/60" />
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-muted">
            Native
          </span>
          <span
            className="font-mono text-[9px] md:text-[10px] font-bold tracking-wider px-2 py-0.5 rounded"
            style={{
              background: 'var(--accent)',
              color: 'white',
            }}
          >
            RUST
          </span>
          <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-muted">
            alternative to
          </span>
        </div>
        <div className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-border/60" />
      </div>

      {/* Competitor chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
        {competitors.map((comp, idx) => (
          <div
            key={idx}
            className="group relative flex items-center gap-2.5 px-4 py-2 rounded-lg bg-card-bg/50 border border-border/40 transition-all duration-200 hover:border-border"
          >
            {/* Strikethrough line */}
            <div className="absolute inset-x-4 top-1/2 h-px bg-muted/30" />

            <span className="font-mono text-[11px] md:text-xs text-muted/70 relative">
              {comp.name}
            </span>
            <span
              className="font-mono text-[8px] md:text-[9px] px-1.5 py-0.5 rounded text-muted/50 bg-background/80 relative"
            >
              {comp.lang}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN EXPORT
// ============================================================================

export function ArchitectureSection(): React.JSX.Element {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[700px] mx-auto">
        <FadeIn>
          <SectionLabel>Architecture</SectionLabel>
        </FadeIn>

        {/* Main container */}
        <FadeIn delay={100}>
        <div className="mt-5">
          {layers.map((layer, idx) => (
            <LayerCard
              key={layer.id}
              layer={layer}
              index={idx}
              isLast={idx === layers.length - 1}
            />
          ))}
        </div>
        </FadeIn>

        {/* Competitor comparison */}
        <FadeIn delay={200}>
          <CompetitorComparison />
        </FadeIn>
      </div>
    </section>
  );
}
