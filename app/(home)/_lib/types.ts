// ============================================================================
// TYPES - All TypeScript interfaces for the landing page
// ============================================================================

export interface BenchmarkBar {
  name: string;
  value: string;
  percentage: number;
  variant: 'agents-sdk' | 'langchain' | 'llamaindex';
}

export interface BenchmarkData {
  label: string;
  value: string;
  unit: string;
  comparison: string;
  bars: BenchmarkBar[];
}

export interface RadarMetricPoint {
  metric: string;
  agentsSdk: number;
  langchain: number;
  llamaindex: number;
  fullMark: number;
}

export interface BenchmarkMetric {
  label: string;
  key: string;
  value: string;
  unit: string;
  comparison: string;
  rawValues: {
    agentsSdk: number;
    langchain: number;
    llamaindex: number;
  };
}

export interface ChangelogEntry {
  version: string;
  date: string;
  tag: 'latest' | 'stable' | 'beta';
  title: string;
  changes: string[];
}

export type ComparisonValue =
  | string
  | {
      type: 'check' | 'cross' | 'partial';
      label?: string;
    };

export interface ComparisonRow {
  feature: string;
  agentsSdk: ComparisonValue;
  langchain: ComparisonValue;
  llamaindex: ComparisonValue;
  rig: ComparisonValue;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Provider {
  name: string;
  icon: string;
}

export interface ArchitectureBox {
  name: string;
  sub: string;
  highlight: boolean;
}

export interface ArchitectureLayer {
  label: string;
  boxes: ArchitectureBox[];
}

export interface LegendItem {
  color: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}
