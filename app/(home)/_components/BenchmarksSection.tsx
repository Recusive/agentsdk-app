import { ChevronUp } from 'lucide-react';
import { SectionLabel } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { benchmarks } from '../_lib/data';
import type { BenchmarkBar } from '../_lib/types';

function getBarColor(variant: BenchmarkBar['variant']): string {
  switch (variant) {
    case 'agents-sdk':
      return 'var(--accent)';
    case 'langchain':
      return 'var(--brand-clay)';
    case 'llamaindex':
      return 'var(--brand-heather)';
  }
}

export function BenchmarksSection(): React.JSX.Element {
  return (
    <section className="pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <div className="flex justify-between items-end mb-8">
          <SectionLabel>Performance</SectionLabel>
          <span className="font-mono text-xs text-muted">
            Measured on M3 Max, 64GB RAM · Claude Sonnet 4 · 1000 iterations
          </span>
        </div>

        <div className="grid grid-cols-3 gap-5">
        {benchmarks.map((benchmark, idx) => (
          <div
            key={idx}
            className="bg-card-bg border border-border rounded-xl p-7"
          >
            {/* Label */}
            <div className="font-mono text-[11px] uppercase tracking-[1px] text-muted mb-2">
              {benchmark.label}
            </div>
            {/* Value */}
            <div className="font-mono text-4xl font-semibold text-foreground mb-1">
              {benchmark.value}
              <span className="text-base text-muted font-normal">{benchmark.unit}</span>
            </div>
            {/* Comparison */}
            <div
              className="text-[13px] flex items-center gap-1"
              style={{ color: 'var(--brand-olive)' }}
            >
              <ChevronUp className="h-3 w-3" />
              {benchmark.comparison}
            </div>

            {/* Bars */}
            <div className="mt-6">
              {benchmark.bars.map((bar, barIdx) => (
                <div
                  key={barIdx}
                  className="grid items-center mb-3"
                  style={{ gridTemplateColumns: '100px 1fr 60px', gap: '12px' }}
                >
                  <span className="font-mono text-xs text-muted">
                    {bar.name}
                  </span>
                  <div
                    className="h-2 rounded overflow-hidden"
                    style={{ background: 'var(--background-secondary)' }}
                  >
                    <div
                      className="h-full rounded transition-[width] duration-500 ease-out"
                      style={{
                        width: `${String(bar.percentage)}%`,
                        background: getBarColor(bar.variant),
                      }}
                    />
                  </div>
                  <span className="font-mono text-xs text-foreground-secondary text-right">
                    {bar.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
        </div>
      </div>
      <SectionDivider className="mt-[30px]" />
    </section>
  );
}
