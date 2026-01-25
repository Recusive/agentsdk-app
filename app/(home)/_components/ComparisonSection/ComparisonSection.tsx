'use client';

import { Check, X, Circle } from 'lucide-react';
import { SectionLabel } from '@/app/_shared/layout';
import { FadeIn } from '@/app/_shared/animation';

// ============================================================================
// TYPES
// ============================================================================

type Status = 'yes' | 'no' | 'partial';

interface ComparisonCell {
  status: Status;
  label?: string;
}

interface ComparisonRow {
  feature: string;
  agentsSdk: ComparisonCell | string;
  claudeSdk: ComparisonCell | string;
  codexCli: ComparisonCell | string;
  openCode: ComparisonCell | string;
}

interface Competitor {
  key: keyof Omit<ComparisonRow, 'feature'>;
  name: string;
  lang: string;
  highlight?: boolean;
}

// ============================================================================
// DATA
// ============================================================================

const competitors: Competitor[] = [
  { key: 'agentsSdk', name: 'agents-sdk', lang: 'Rust', highlight: true },
  { key: 'claudeSdk', name: 'Claude Agent SDK', lang: 'TS / Python' },
  { key: 'codexCli', name: 'Codex CLI', lang: 'TypeScript' },
  { key: 'openCode', name: 'OpenCode', lang: 'TypeScript' },
];

const comparisonData: ComparisonRow[] = [
  {
    feature: 'Language',
    agentsSdk: 'Rust',
    claudeSdk: 'TypeScript / Python',
    codexCli: 'TypeScript',
    openCode: 'TypeScript',
  },
  {
    feature: 'Type Safety',
    agentsSdk: { status: 'yes', label: 'Compile-time' },
    claudeSdk: { status: 'partial', label: 'Runtime (TS)' },
    codexCli: { status: 'partial', label: 'Runtime' },
    openCode: { status: 'partial', label: 'Runtime' },
  },
  {
    feature: 'Memory Safety',
    agentsSdk: { status: 'yes', label: 'Guaranteed' },
    claudeSdk: { status: 'no', label: 'GC-based' },
    codexCli: { status: 'no', label: 'GC-based' },
    openCode: { status: 'no', label: 'GC-based' },
  },
  {
    feature: 'Async Runtime',
    agentsSdk: { status: 'yes', label: 'tokio' },
    claudeSdk: { status: 'yes', label: 'Node / asyncio' },
    codexCli: { status: 'yes', label: 'Node.js' },
    openCode: { status: 'yes', label: 'Node.js' },
  },
  {
    feature: 'Native Binary',
    agentsSdk: { status: 'yes', label: 'Single binary' },
    claudeSdk: { status: 'no', label: 'Requires runtime' },
    codexCli: { status: 'no', label: 'Requires Node' },
    openCode: { status: 'no', label: 'Requires Node' },
  },
  {
    feature: 'Tauri Integration',
    agentsSdk: { status: 'yes', label: 'Native' },
    claudeSdk: { status: 'partial', label: 'Via IPC' },
    codexCli: { status: 'partial', label: 'Via IPC' },
    openCode: { status: 'partial', label: 'Via IPC' },
  },
  {
    feature: 'Tool System',
    agentsSdk: { status: 'yes', label: 'Derive macros' },
    claudeSdk: { status: 'yes', label: 'Function schema' },
    codexCli: { status: 'yes', label: 'Function schema' },
    openCode: { status: 'yes', label: 'Function schema' },
  },
  {
    feature: 'Streaming',
    agentsSdk: { status: 'yes', label: 'Zero-copy' },
    claudeSdk: { status: 'yes' },
    codexCli: { status: 'yes' },
    openCode: { status: 'yes' },
  },
  {
    feature: 'Cold Start',
    agentsSdk: '~2ms',
    claudeSdk: '~150ms',
    codexCli: '~120ms',
    openCode: '~100ms',
  },
  {
    feature: 'Binary Size',
    agentsSdk: '~4MB',
    claudeSdk: '~80MB+',
    codexCli: '~60MB+',
    openCode: '~50MB+',
  },
];

// ============================================================================
// COMPONENTS
// ============================================================================

function StatusIcon({ status }: { status: Status }): React.JSX.Element {
  const configs = {
    yes: {
      icon: Check,
      bg: 'rgba(139, 155, 122, 0.15)',
      border: 'var(--brand-olive)',
      color: 'var(--brand-olive)',
    },
    no: {
      icon: X,
      bg: 'rgba(139, 115, 85, 0.1)',
      border: 'var(--border)',
      color: 'var(--muted)',
    },
    partial: {
      icon: Circle,
      bg: 'rgba(196, 169, 139, 0.15)',
      border: 'var(--brand-clay)',
      color: 'var(--brand-clay)',
    },
  };

  const config = configs[status];
  const Icon = config.icon;

  return (
    <span
      className="inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0"
      style={{
        background: config.bg,
        border: `1px solid ${config.border}`,
      }}
    >
      <Icon
        className="w-3 h-3"
        style={{ color: config.color }}
        strokeWidth={status === 'partial' ? 0 : 2.5}
        fill={status === 'partial' ? config.color : 'none'}
      />
    </span>
  );
}

function CellValue({ data, highlight }: { data: ComparisonCell | string; highlight?: boolean }): React.JSX.Element {
  if (typeof data === 'string') {
    return (
      <span className={`font-mono text-xs ${highlight ? 'text-foreground font-medium' : 'text-muted'}`}>
        {data}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <StatusIcon status={data.status} />
      {data.label && (
        <span className={`font-mono text-[11px] ${highlight ? 'text-foreground' : 'text-muted'}`}>
          {data.label}
        </span>
      )}
    </span>
  );
}

// Mobile: Feature cards with competitor rows
function MobileView(): React.JSX.Element {
  return (
    <div className="md:hidden space-y-3">
      {comparisonData.map((row, idx) => (
        <div
          key={idx}
          className="bg-card-bg border border-border rounded-xl overflow-hidden"
        >
          {/* Feature header */}
          <div className="px-4 py-3 border-b border-border/50 bg-background/30">
            <span className="font-mono text-xs font-medium text-foreground">
              {row.feature}
            </span>
          </div>

          {/* Competitor values */}
          <div className="divide-y divide-border/30">
            {competitors.map((comp) => (
              <div
                key={comp.key}
                className="flex items-center justify-between px-4 py-2.5"
                style={{
                  background: comp.highlight ? 'rgba(224, 122, 107, 0.06)' : 'transparent',
                }}
              >
                <div className="flex items-center gap-2">
                  {comp.highlight && (
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  )}
                  <span className={`font-mono text-[11px] ${comp.highlight ? 'text-accent font-medium' : 'text-muted'}`}>
                    {comp.name}
                  </span>
                </div>
                <CellValue data={row[comp.key]} highlight={comp.highlight} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Desktop: Horizontal table view
function DesktopView(): React.JSX.Element {
  return (
    <div className="hidden md:block border border-border rounded-xl overflow-hidden bg-card-bg">
      {/* Header */}
      <div
        className="grid border-b border-border"
        style={{ gridTemplateColumns: '1.5fr repeat(4, 1fr)' }}
      >
        <div className="px-5 py-4 font-mono text-[11px] uppercase tracking-[1px] font-medium text-muted">
          Feature
        </div>
        {competitors.map((comp) => (
          <div
            key={comp.key}
            className={`px-5 py-4 font-mono text-[11px] uppercase tracking-[1px] font-medium ${
              comp.highlight ? 'text-accent' : 'text-muted'
            }`}
            style={{
              background: comp.highlight ? 'rgba(224, 122, 107, 0.12)' : 'transparent',
            }}
          >
            <div className="flex items-center gap-2">
              {comp.highlight && (
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              )}
              {comp.name}
            </div>
            <span className={`block text-[9px] tracking-normal normal-case mt-0.5 ${
              comp.highlight ? 'text-accent/60' : 'text-muted/60'
            }`}>
              {comp.lang}
            </span>
          </div>
        ))}
      </div>

      {/* Rows */}
      <div>
        {comparisonData.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="grid transition-colors duration-150 hover:bg-background/30"
            style={{ gridTemplateColumns: '1.5fr repeat(4, 1fr)' }}
          >
            <div className="px-5 py-3.5 font-medium text-[13px] text-foreground flex items-center border-b border-border/30">
              {row.feature}
            </div>
            {competitors.map((comp) => (
              <div
                key={comp.key}
                className="px-5 py-3.5 flex items-center border-b border-border/30"
                style={{
                  background: comp.highlight ? 'rgba(224, 122, 107, 0.06)' : 'transparent',
                }}
              >
                <CellValue data={row[comp.key]} highlight={comp.highlight} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Footer Legend */}
      <div className="px-5 py-4 border-t border-border/50 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <StatusIcon status="yes" />
          <span className="font-mono text-[10px] text-muted">Supported</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusIcon status="partial" />
          <span className="font-mono text-[10px] text-muted">Partial</span>
        </div>
        <div className="flex items-center gap-2">
          <StatusIcon status="no" />
          <span className="font-mono text-[10px] text-muted">Not available</span>
        </div>
      </div>
    </div>
  );
}

function FirstInRustBadge(): React.JSX.Element {
  return (
    <div className="flex items-center justify-center mb-5">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="font-mono text-[10px] md:text-[11px] text-accent font-medium uppercase tracking-wide">
          First Native Rust Agent SDK
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN EXPORT
// ============================================================================

export function ComparisonSection(): React.JSX.Element {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto">
        <FadeIn>
          <SectionLabel>How we compare</SectionLabel>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mt-5">
            <FirstInRustBadge />
            <MobileView />
            <DesktopView />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
