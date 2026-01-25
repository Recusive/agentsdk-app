import { SectionLabel } from '@/app/_shared/layout';
import { FadeIn } from '@/app/_shared/animation';
import { benchmarkMetrics } from '../../_lib/data';
import { MetricPieChartWrapper } from './MetricPieChartWrapper';

// Static legend component - rendered on server
function LegendDot({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}): React.JSX.Element {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span className="font-mono text-[11px] text-muted">{label}</span>
      </div>
      <span className="font-mono text-[11px] text-foreground-secondary">{value}</span>
    </div>
  );
}

// Pre-computed display values - no need to recalculate
const metricDisplayValues: Record<string, { agentsSdk: string; langchain: string; llamaindex: string }> = {
  latency: { agentsSdk: '2.3ms', langchain: '108ms', llamaindex: '89ms' },
  memory: { agentsSdk: '12MB', langchain: '218MB', llamaindex: '164MB' },
  throughput: { agentsSdk: '8.4k', langchain: '680', llamaindex: '920' },
};

export function BenchmarksSection(): React.JSX.Element {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto">
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2 mb-6 sm:mb-8">
            <SectionLabel>Performance</SectionLabel>
            <span className="font-mono text-[10px] sm:text-xs text-muted">
              M3 Max, 64GB RAM · Claude Sonnet 4 · 1000 iterations
            </span>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {benchmarkMetrics.map((metric, idx) => (
            <div
              key={metric.key}
              className="bg-card-bg border border-border rounded-xl p-4 sm:p-6"
            >
              <FadeIn delay={idx * 100}>
                {/* Header */}
                <div className="font-mono text-[11px] uppercase tracking-[1px] text-muted mb-1">
                  {metric.label}
                </div>

                {/* Value */}
                <div className="font-mono text-4xl font-semibold text-foreground mb-1">
                  {metric.value}
                  <span className="text-base text-muted font-normal">{metric.unit}</span>
                </div>

                {/* Comparison */}
                <div
                  className="text-[13px] mb-4"
                  style={{ color: 'var(--brand-olive)' }}
                >
                  {metric.comparison}
                </div>

                {/* Pie Chart */}
                <MetricPieChartWrapper
                  metricKey={metric.key}
                  rawValues={metric.rawValues}
                />

                {/* Legend */}
                <div className="space-y-1.5 mt-2">
                  <LegendDot
                    color="var(--chart-1)"
                    label="agents-sdk"
                    value={metricDisplayValues[metric.key]?.agentsSdk ?? ''}
                  />
                  <LegendDot
                    color="var(--chart-2)"
                    label="LangChain"
                    value={metricDisplayValues[metric.key]?.langchain ?? ''}
                  />
                  <LegendDot
                    color="var(--chart-3)"
                    label="LlamaIndex"
                    value={metricDisplayValues[metric.key]?.llamaindex ?? ''}
                  />
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
