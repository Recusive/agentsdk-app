'use client';

import dynamic from 'next/dynamic';

// Dynamic import for Recharts - loads only when needed, reduces initial bundle by ~150KB
// Must be in a Client Component to use ssr: false
const MetricPieChart = dynamic(
  () => import('./MetricPieChart').then((mod) => mod.MetricPieChart),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-square w-full max-w-[180px] mx-auto flex items-center justify-center">
        <div className="w-[130px] h-[130px] rounded-full border-8 border-dashed border-border animate-pulse" />
      </div>
    ),
  }
);

interface MetricPieChartWrapperProps {
  metricKey: string;
  rawValues: {
    agentsSdk: number;
    langchain: number;
    llamaindex: number;
  };
}

export function MetricPieChartWrapper({ metricKey, rawValues }: MetricPieChartWrapperProps): React.JSX.Element {
  return <MetricPieChart metricKey={metricKey} rawValues={rawValues} />;
}
