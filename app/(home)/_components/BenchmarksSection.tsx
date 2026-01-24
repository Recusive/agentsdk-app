'use client';

import { useState } from 'react';
import { Pie, PieChart, Cell, Sector } from 'recharts';
import { SectionLabel } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { benchmarkMetrics } from '../_lib/data';

const chartConfig = {
  agentsSdk: {
    label: 'agents-sdk',
    color: 'var(--chart-1)',
  },
  langchain: {
    label: 'LangChain',
    color: 'var(--chart-2)',
  },
  llamaindex: {
    label: 'LlamaIndex',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig;

const COLORS = {
  agentsSdk: 'var(--chart-1)',
  langchain: 'var(--chart-2)',
  llamaindex: 'var(--chart-3)',
};

// Normalize values for display (0-100 scale, higher = better)
function normalizeMetric(
  key: string,
  values: { agentsSdk: number; langchain: number; llamaindex: number }
): { agentsSdk: number; langchain: number; llamaindex: number } {
  const { agentsSdk, langchain, llamaindex } = values;

  if (key === 'throughput') {
    const max = Math.max(agentsSdk, langchain, llamaindex);
    return {
      agentsSdk: Math.round((agentsSdk / max) * 100),
      langchain: Math.round((langchain / max) * 100),
      llamaindex: Math.round((llamaindex / max) * 100),
    };
  } else {
    const max = Math.max(agentsSdk, langchain, llamaindex);
    return {
      agentsSdk: Math.round((1 - agentsSdk / max) * 100) + 5,
      langchain: Math.round((1 - langchain / max) * 100) + 5,
      llamaindex: Math.round((1 - llamaindex / max) * 100) + 5,
    };
  }
}

interface SectorProps {
  cx: number;
  cy: number;
  innerRadius: number;
  outerRadius: number;
  startAngle: number;
  endAngle: number;
  fill: string;
}

interface SectorPropsWithStroke extends SectorProps {
  stroke: string;
}

function renderActiveShape(props: unknown): React.JSX.Element {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, stroke } = props as SectorPropsWithStroke;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 3}
        outerRadius={outerRadius + 3}
        startAngle={startAngle}
        endAngle={endAngle}
        fill="transparent"
        stroke={stroke}
        strokeWidth={10}
        strokeDasharray="1 6"
        strokeLinecap="round"
        style={{ filter: 'brightness(1.15)' }}
      />
    </g>
  );
}

function MetricPieChart({
  metricKey,
  rawValues,
}: {
  metricKey: string;
  rawValues: { agentsSdk: number; langchain: number; llamaindex: number };
}): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);
  const normalized = normalizeMetric(metricKey, rawValues);

  const chartData = [
    {
      name: 'agents-sdk',
      value: normalized.agentsSdk,
      fill: COLORS.agentsSdk,
      color: COLORS.agentsSdk,
    },
    {
      name: 'LangChain',
      value: normalized.langchain,
      fill: COLORS.langchain,
      color: COLORS.langchain,
    },
    {
      name: 'LlamaIndex',
      value: normalized.llamaindex,
      fill: COLORS.llamaindex,
      color: COLORS.llamaindex,
    },
  ];

  return (
    <ChartContainer
      config={chartConfig}
      className="aspect-square w-full max-w-[180px] mx-auto"
    >
      <PieChart>
        <ChartTooltip
          content={
            <ChartTooltipContent
              hideLabel
              formatter={(value, _name, item) => (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.payload.color }}
                    />
                    <span className="text-muted-foreground">
                      {item.payload.name}
                    </span>
                  </div>
                  <span className="font-mono font-medium tabular-nums">
                    {value}%
                  </span>
                </div>
              )}
            />
          }
        />
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={65}
          paddingAngle={8}
          dataKey="value"
          activeIndex={activeIndex}
          activeShape={renderActiveShape}
          onMouseEnter={(_, index) => setActiveIndex(index)}
          onMouseLeave={() => setActiveIndex(undefined)}
          style={{ cursor: 'pointer' }}
        >
          {chartData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill="transparent"
              stroke={entry.fill}
              strokeWidth={8}
              strokeDasharray="1 6"
              strokeLinecap="round"
            />
          ))}
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}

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

export function BenchmarksSection(): React.JSX.Element {
  const metricDisplayValues: Record<string, { agentsSdk: string; langchain: string; llamaindex: string }> = {
    latency: { agentsSdk: '2.3ms', langchain: '108ms', llamaindex: '89ms' },
    memory: { agentsSdk: '12MB', langchain: '218MB', llamaindex: '164MB' },
    throughput: { agentsSdk: '8.4k', langchain: '680', llamaindex: '920' },
  };

  return (
    <section className="pb-6 sm:pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2 mb-6 sm:mb-8">
          <SectionLabel>Performance</SectionLabel>
          <span className="font-mono text-[10px] sm:text-xs text-muted">
            M3 Max, 64GB RAM · Claude Sonnet 4 · 1000 iterations
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {benchmarkMetrics.map((metric) => (
            <div
              key={metric.key}
              className="bg-card-bg border border-border rounded-xl p-4 sm:p-6"
            >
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
              <MetricPieChart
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
            </div>
          ))}
        </div>
      </div>
      <SectionDivider className="mt-6 sm:mt-[30px]" />
    </section>
  );
}
