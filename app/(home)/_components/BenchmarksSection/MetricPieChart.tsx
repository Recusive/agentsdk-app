'use client';

import { useState, useMemo } from 'react';
import { Pie, PieChart, Sector, type PieSectorShapeProps } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/app/_shared/data';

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

interface RawValues {
  agentsSdk: number;
  langchain: number;
  llamaindex: number;
}

// Normalize values for display (0-100 scale, higher = better)
function normalizeMetric(key: string, values: RawValues): RawValues {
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
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, stroke } =
    props as SectorPropsWithStroke;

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

interface MetricPieChartProps {
  metricKey: string;
  rawValues: RawValues;
}

export function MetricPieChart({ metricKey, rawValues }: MetricPieChartProps): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);

  // Memoize chart data to prevent recalculation on hover state changes
  // Rule: rerender-memo - expensive computation should be memoized
  const chartData = useMemo(() => {
    const normalized = normalizeMetric(metricKey, rawValues);
    return [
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
  }, [metricKey, rawValues]);

  return (
    <ChartContainer config={chartConfig} className="aspect-square w-full max-w-[180px] mx-auto">
      <PieChart>
        <ChartTooltip
          content={
            <ChartTooltipContent
              hideLabel
              formatter={(
                value: number,
                _name: string,
                item: { payload?: Record<string, unknown> }
              ) => {
                const payload = item.payload as { color?: string; name?: string } | undefined;
                return (
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: payload?.color }}
                      />
                      <span className="text-muted-foreground">{payload?.name}</span>
                    </div>
                    <span className="font-mono font-medium tabular-nums">{value}%</span>
                  </div>
                );
              }}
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
          onMouseEnter={(_, index) => {
            setActiveIndex(index);
          }}
          onMouseLeave={() => {
            setActiveIndex(undefined);
          }}
          style={{ cursor: 'pointer' }}
          shape={(props: PieSectorShapeProps, index: number) => {
            const isActive = index === activeIndex;
            const fillColor = props.fill ?? 'transparent';
            return (
              <>
                <Sector
                  {...props}
                  fill="transparent"
                  stroke={fillColor}
                  strokeWidth={8}
                  strokeDasharray="1 6"
                  strokeLinecap="round"
                />
                {isActive && renderActiveShape({ ...props, fill: fillColor, stroke: fillColor })}
              </>
            );
          }}
        />
      </PieChart>
    </ChartContainer>
  );
}
