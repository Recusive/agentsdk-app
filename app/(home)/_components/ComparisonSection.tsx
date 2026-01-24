'use client';

import { Check, X, Circle } from 'lucide-react';
import { SectionLabel } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { comparisonData } from '../_lib/data';
import type { ComparisonValue } from '../_lib/types';

function StatusBadge({ data }: { data: ComparisonValue }): React.JSX.Element {
  if (typeof data === 'string') {
    return (
      <span className="font-mono text-[13px] text-foreground-secondary">
        {data}
      </span>
    );
  }

  const configs = {
    check: {
      icon: Check,
      bg: 'rgba(139, 155, 122, 0.12)',
      border: 'var(--brand-olive)',
      color: 'var(--brand-olive)',
    },
    cross: {
      icon: X,
      bg: 'rgba(139, 115, 85, 0.08)',
      border: 'var(--border)',
      color: 'var(--muted)',
    },
    partial: {
      icon: Circle,
      bg: 'rgba(196, 169, 139, 0.12)',
      border: 'var(--brand-clay)',
      color: 'var(--brand-clay)',
    },
  };

  const config = configs[data.type];
  const Icon = config.icon;

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="inline-flex items-center justify-center w-5 h-5 rounded-full"
        style={{
          background: config.bg,
          border: `1px solid ${config.border}`,
        }}
      >
        <Icon
          className="w-3 h-3"
          style={{ color: config.color }}
          strokeWidth={data.type === 'partial' ? 0 : 2.5}
          fill={data.type === 'partial' ? config.color : 'none'}
        />
      </span>
      {data.label && (
        <span className="font-mono text-[12px] text-muted">{data.label}</span>
      )}
    </span>
  );
}

const columns = [
  { key: 'feature', label: 'Feature', highlight: false },
  { key: 'agentsSdk', label: 'agents-sdk', highlight: true },
  { key: 'langchain', label: 'LangChain', highlight: false },
  { key: 'llamaindex', label: 'LlamaIndex', highlight: false },
  { key: 'rig', label: 'Rig', highlight: false },
] as const;

export function ComparisonSection(): React.JSX.Element {
  return (
    <section className="pb-6 sm:pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <SectionLabel>How we compare</SectionLabel>

        {/* Scrollable container on mobile */}
        <div className="mt-6 sm:mt-8 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto">
          <div className="min-w-[600px] sm:min-w-0 border border-border rounded-xl overflow-hidden bg-card-bg">
          {/* Header */}
          <div
            className="grid border-b border-border"
            style={{ gridTemplateColumns: '1.4fr repeat(4, 1fr)' }}
          >
            {columns.map((col) => (
              <div
                key={col.key}
                className={`
                  px-3 py-3 sm:px-5 sm:py-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[1px] font-medium text-left
                  ${col.highlight ? 'text-accent' : 'text-muted'}
                `}
                style={{
                  background: col.highlight
                    ? 'rgba(224, 122, 107, 0.15)'
                    : 'transparent',
                }}
              >
                {col.label}
                {col.highlight && (
                  <span className="block text-[9px] tracking-normal normal-case text-accent/60 mt-0.5">
                    Rust
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Rows */}
          <div>
            {comparisonData.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="grid transition-colors duration-150 hover:bg-background/50"
                style={{ gridTemplateColumns: '1.4fr repeat(4, 1fr)' }}
              >
                {/* Feature name */}
                <div className="px-3 py-3 sm:px-5 sm:py-4 font-medium text-[12px] sm:text-[13px] text-foreground flex items-center border-b border-border/50">
                  {row.feature}
                </div>

                {/* agents-sdk (highlighted) */}
                <div
                  className="px-3 py-3 sm:px-5 sm:py-4 flex items-center border-b border-border/50"
                  style={{ background: 'rgba(224, 122, 107, 0.08)' }}
                >
                  <StatusBadge data={row.agentsSdk} />
                </div>

                {/* LangChain */}
                <div className="px-3 py-3 sm:px-5 sm:py-4 flex items-center border-b border-border/50">
                  <StatusBadge data={row.langchain} />
                </div>

                {/* LlamaIndex */}
                <div className="px-3 py-3 sm:px-5 sm:py-4 flex items-center border-b border-border/50">
                  <StatusBadge data={row.llamaindex} />
                </div>

                {/* Rig */}
                <div className="px-3 py-3 sm:px-5 sm:py-4 flex items-center border-b border-border/50">
                  <StatusBadge data={row.rig} />
                </div>
              </div>
            ))}
          </div>

          {/* Footer legend */}
          <div className="px-3 py-3 sm:px-5 sm:py-4 border-t border-border/50 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full"
                style={{
                  background: 'rgba(139, 155, 122, 0.12)',
                  border: '1px solid var(--brand-olive)',
                }}
              >
                <Check className="w-2.5 h-2.5" style={{ color: 'var(--brand-olive)' }} strokeWidth={2.5} />
              </span>
              <span className="font-mono text-[10px] text-muted">Supported</span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full"
                style={{
                  background: 'rgba(196, 169, 139, 0.12)',
                  border: '1px solid var(--brand-clay)',
                }}
              >
                <Circle className="w-2.5 h-2.5" fill="var(--brand-clay)" style={{ color: 'var(--brand-clay)' }} strokeWidth={0} />
              </span>
              <span className="font-mono text-[10px] text-muted">Partial</span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full"
                style={{
                  background: 'rgba(139, 115, 85, 0.08)',
                  border: '1px solid var(--border)',
                }}
              >
                <X className="w-2.5 h-2.5" style={{ color: 'var(--muted)' }} strokeWidth={2.5} />
              </span>
              <span className="font-mono text-[10px] text-muted">Not available</span>
            </div>
          </div>
        </div>
        </div>
      </div>
      <SectionDivider className="mt-6 sm:mt-[30px]" />
    </section>
  );
}
