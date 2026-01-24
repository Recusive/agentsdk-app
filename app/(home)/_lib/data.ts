import type {
  Feature,
  Provider,
  BenchmarkData,
  ChangelogEntry,
  ComparisonRow,
  ArchitectureLayer,
  LegendItem,
} from './types';

// ============================================================================
// DATA - All typed data arrays for the landing page
// ============================================================================

export const features: Feature[] = [
  {
    icon: 'zap',
    title: 'Zero-Cost Abstractions',
    description: 'Compile-time checked agent definitions. No reflection, no runtime overhead. Pure Rust performance.',
  },
  {
    icon: 'git-branch',
    title: 'Multi-Model Routing',
    description: 'Route tasks across providers with automatic fallbacks. Cost and latency-aware scheduling built in.',
  },
  {
    icon: 'wrench',
    title: 'Type-Safe Tools',
    description: 'Derive macros for tool schemas. Full serde integration with automatic validation.',
  },
  {
    icon: 'activity',
    title: 'Tracing Integration',
    description: 'First-class tracing support. Export to OpenTelemetry, Jaeger, or any tracing subscriber.',
  },
  {
    icon: 'refresh-cw',
    title: 'Async Streams',
    description: 'Native async/await with tokio. Stream responses, handle backpressure, cancel anytime.',
  },
  {
    icon: 'shield',
    title: 'Memory Safe',
    description: "Rust's guarantees extend to your agents. No data races, no null pointers, no surprises.",
  },
];

export const providers: Provider[] = [
  { name: 'OpenAI', icon: 'circle' },
  { name: 'Anthropic', icon: 'layers' },
  { name: 'Gemini', icon: 'hexagon' },
  { name: 'Ollama', icon: 'square' },
  { name: 'Groq', icon: 'circle-dot' },
  { name: 'Mistral', icon: 'box' },
  { name: 'Local', icon: 'cpu' },
];

export const benchmarks: BenchmarkData[] = [
  {
    label: 'Cold Start Latency',
    value: '2.3',
    unit: 'ms',
    comparison: '47x faster than LangChain',
    bars: [
      { name: 'agents-sdk', value: '2.3ms', percentage: 8, variant: 'agents-sdk' },
      { name: 'LangChain', value: '108ms', percentage: 85, variant: 'langchain' },
      { name: 'LlamaIndex', value: '89ms', percentage: 70, variant: 'llamaindex' },
    ],
  },
  {
    label: 'Memory Usage',
    value: '12',
    unit: 'MB',
    comparison: '18x less than LangChain',
    bars: [
      { name: 'agents-sdk', value: '12MB', percentage: 6, variant: 'agents-sdk' },
      { name: 'LangChain', value: '218MB', percentage: 100, variant: 'langchain' },
      { name: 'LlamaIndex', value: '164MB', percentage: 75, variant: 'llamaindex' },
    ],
  },
  {
    label: 'Throughput',
    value: '8.4k',
    unit: 'req/s',
    comparison: '12x higher than LangChain',
    bars: [
      { name: 'agents-sdk', value: '8.4k', percentage: 100, variant: 'agents-sdk' },
      { name: 'LangChain', value: '680', percentage: 8, variant: 'langchain' },
      { name: 'LlamaIndex', value: '920', percentage: 11, variant: 'llamaindex' },
    ],
  },
];

export const changelog: ChangelogEntry[] = [
  {
    version: 'v0.4.0',
    date: 'Jan 20, 2026',
    tag: 'latest',
    title: 'Multi-model routing & cost tracking',
    changes: [
      'New Router trait for custom model selection logic',
      'Built-in cost tracking per provider with budget limits',
      'Automatic fallback chains when primary model fails',
      'Gemini 2.0 provider support',
    ],
  },
  {
    version: 'v0.3.2',
    date: 'Jan 8, 2026',
    tag: 'stable',
    title: 'Streaming improvements',
    changes: [
      'Zero-copy streaming with Pin<Box<dyn Stream>>',
      'Backpressure handling for slow consumers',
      'Fixed memory leak in long-running streams',
    ],
  },
  {
    version: 'v0.3.0',
    date: 'Dec 15, 2025',
    tag: 'stable',
    title: 'Tool system overhaul',
    changes: [
      'New #[derive(Tool)] macro with automatic schema generation',
      'Validation via validator crate integration',
      'Async tool execution with timeout support',
      'MCP server compatibility layer',
    ],
  },
  {
    version: 'v0.5.0-beta',
    date: 'Coming Feb 2026',
    tag: 'beta',
    title: 'Multi-agent orchestration',
    changes: [
      'Agent-to-agent communication primitives',
      'Supervisor pattern with delegation',
      'Shared memory between agents',
      'Visual workflow builder integration',
    ],
  },
];

export const comparisonData: ComparisonRow[] = [
  {
    feature: 'Language',
    agentsSdk: 'Rust',
    langchain: 'Python',
    llamaindex: 'Python',
    rig: 'Rust',
  },
  {
    feature: 'Type Safety',
    agentsSdk: { type: 'check', label: 'Compile-time' },
    langchain: { type: 'cross', label: 'Runtime only' },
    llamaindex: { type: 'cross', label: 'Runtime only' },
    rig: { type: 'check', label: 'Compile-time' },
  },
  {
    feature: 'Async Native',
    agentsSdk: { type: 'check', label: 'tokio' },
    langchain: { type: 'partial', label: 'asyncio optional' },
    llamaindex: { type: 'partial', label: 'asyncio optional' },
    rig: { type: 'check', label: 'tokio' },
  },
  {
    feature: 'Multi-Model Routing',
    agentsSdk: { type: 'check', label: 'Built-in' },
    langchain: { type: 'check', label: 'Via chains' },
    llamaindex: { type: 'partial', label: 'Limited' },
    rig: { type: 'cross', label: 'Manual' },
  },
  {
    feature: 'Tool Derive Macros',
    agentsSdk: { type: 'check' },
    langchain: { type: 'cross' },
    llamaindex: { type: 'cross' },
    rig: { type: 'check' },
  },
  {
    feature: 'Streaming',
    agentsSdk: { type: 'check', label: 'Zero-copy' },
    langchain: { type: 'check' },
    llamaindex: { type: 'check' },
    rig: { type: 'check' },
  },
  {
    feature: 'Memory Management',
    agentsSdk: { type: 'check', label: 'Automatic' },
    langchain: { type: 'check' },
    llamaindex: { type: 'check' },
    rig: { type: 'partial', label: 'Basic' },
  },
  {
    feature: 'Tracing/Observability',
    agentsSdk: { type: 'check', label: 'tracing crate' },
    langchain: { type: 'check', label: 'LangSmith' },
    llamaindex: { type: 'partial', label: 'Limited' },
    rig: { type: 'cross' },
  },
  {
    feature: 'Binary Size',
    agentsSdk: '~4MB',
    langchain: '~150MB+',
    llamaindex: '~120MB+',
    rig: '~3MB',
  },
  {
    feature: 'Dependencies',
    agentsSdk: '12',
    langchain: '80+',
    llamaindex: '60+',
    rig: '8',
  },
];

export const architectureLayers: ArchitectureLayer[] = [
  {
    label: 'Your Code',
    boxes: [
      { name: 'Agent Definition', sub: 'struct MyAgent', highlight: false },
      { name: 'Tool Implementations', sub: '#[derive(Tool)]', highlight: false },
      { name: 'Workflows', sub: 'async fn', highlight: false },
    ],
  },
  {
    label: 'Core SDK',
    boxes: [
      { name: 'Agent Runtime', sub: 'Orchestration loop', highlight: true },
      { name: 'Tool Registry', sub: 'Schema + validation', highlight: true },
      { name: 'Memory Manager', sub: 'Context window', highlight: true },
      { name: 'Router', sub: 'Model selection', highlight: true },
    ],
  },
  {
    label: 'Providers',
    boxes: [
      { name: 'anthropic', sub: 'Claude models', highlight: false },
      { name: 'openai', sub: 'GPT models', highlight: false },
      { name: 'ollama', sub: 'Local models', highlight: false },
      { name: 'custom', sub: 'Implement trait', highlight: false },
    ],
  },
  {
    label: 'Storage',
    boxes: [
      { name: 'In-Memory', sub: 'Default', highlight: false },
      { name: 'SQLite', sub: 'Persistent', highlight: false },
      { name: 'Redis', sub: 'Distributed', highlight: false },
      { name: 'Qdrant', sub: 'Vector search', highlight: false },
    ],
  },
];

export const architectureLegend: LegendItem[] = [
  { color: 'var(--accent)', label: 'Core SDK (always included)' },
  { color: 'var(--brand-heather)', label: 'Feature-gated providers' },
  { color: 'var(--brand-olive)', label: 'Optional storage backends' },
];

export const navLinks = ['Docs', 'Examples', 'crates.io', 'GitHub'];

export const footerLinks = ['Docs', 'crates.io', 'GitHub', 'Discord'];
