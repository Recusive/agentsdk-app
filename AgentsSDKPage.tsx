'use client';

import React, { useState } from 'react';

// ============================================================================
// TYPES
// ============================================================================

interface BenchmarkData {
  label: string;
  value: string;
  unit: string;
  comparison: string;
  bars: {
    name: string;
    value: string;
    percentage: number;
    variant: 'agents-sdk' | 'langchain' | 'llamaindex';
  }[];
}

interface ChangelogEntry {
  version: string;
  date: string;
  tag: 'latest' | 'stable' | 'beta';
  title: string;
  changes: string[];
}

interface ComparisonRow {
  feature: string;
  agentsSdk: string | { type: 'check' | 'cross' | 'partial'; label?: string };
  langchain: string | { type: 'check' | 'cross' | 'partial'; label?: string };
  llamaindex: string | { type: 'check' | 'cross' | 'partial'; label?: string };
  rig: string | { type: 'check' | 'cross' | 'partial'; label?: string };
}

// ============================================================================
// DATA
// ============================================================================

const features = [
  {
    icon: '⚡',
    title: 'Zero-Cost Abstractions',
    description: 'Compile-time checked agent definitions. No reflection, no runtime overhead. Pure Rust performance.',
  },
  {
    icon: '🔀',
    title: 'Multi-Model Routing',
    description: 'Route tasks across providers with automatic fallbacks. Cost and latency-aware scheduling built in.',
  },
  {
    icon: '🛠️',
    title: 'Type-Safe Tools',
    description: 'Derive macros for tool schemas. Full serde integration with automatic validation.',
  },
  {
    icon: '📊',
    title: 'Tracing Integration',
    description: 'First-class tracing support. Export to OpenTelemetry, Jaeger, or any tracing subscriber.',
  },
  {
    icon: '🔄',
    title: 'Async Streams',
    description: 'Native async/await with tokio. Stream responses, handle backpressure, cancel anytime.',
  },
  {
    icon: '🔒',
    title: 'Memory Safe',
    description: "Rust's guarantees extend to your agents. No data races, no null pointers, no surprises.",
  },
];

const providers = [
  { name: 'OpenAI', icon: 'circle' },
  { name: 'Anthropic', icon: 'layers' },
  { name: 'Gemini', icon: 'hexagon' },
  { name: 'Ollama', icon: 'square' },
  { name: 'Groq', icon: 'circle-dot' },
  { name: 'Mistral', icon: 'box' },
  { name: 'Local', icon: 'cpu' },
];

const benchmarks: BenchmarkData[] = [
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

const changelog: ChangelogEntry[] = [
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

const comparisonData: ComparisonRow[] = [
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

const architectureLayers = [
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

// ============================================================================
// STYLES
// ============================================================================

const styles = `
  :root {
    --brand-oat: #E8E0D5;
    --brand-clay: #C4A98B;
    --brand-sand: #D4C5B5;
    --brand-coral: #E07A6B;
    --brand-brown: #8B7355;
    --brand-dark-brown: #5C4F3D;
    --brand-headline: #3D3630;
    --brand-heather: #9B8AA6;
    --brand-olive: #8B9B7A;
    --brand-fig: #7A6B8A;
  }

  [data-theme="light"] {
    --background: #E8E0D5;
    --background-secondary: #D4C5B5;
    --foreground: #3D3630;
    --foreground-secondary: #5C4F3D;
    --muted: #8B7355;
    --accent: #E07A6B;
    --accent-secondary: #C4A98B;
    --border: #C4A98B;
    --card-bg: #F5EFE7;
  }

  [data-theme="dark"] {
    --background: oklch(18% 0.012 55);
    --background-secondary: oklch(22% 0.015 55);
    --foreground: oklch(92% 0.015 70);
    --foreground-secondary: oklch(75% 0.02 65);
    --muted: oklch(55% 0.025 55);
    --accent: #E07A6B;
    --accent-secondary: #C4A98B;
    --border: oklch(30% 0.02 55);
    --card-bg: oklch(20% 0.012 55);
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'DM Sans', -apple-system, sans-serif;
    background: var(--background);
    color: var(--foreground);
    line-height: 1.6;
    min-height: 100vh;
  }
`;

// ============================================================================
// ICONS
// ============================================================================

const Icons = {
  Copy: () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M2.75.5C1.78.5 1 1.28 1 2.25v7.5c0 .97.78 1.75 1.75 1.75H4.5V10H2.75a.25.25 0 0 1-.25-.25v-7.5c0-.14.11-.25.25-.25h5.5c.14 0 .25.11.25.25V3H10v-.75C10 1.28 9.22.5 8.25.5zm5 4C6.78 4.5 6 5.28 6 6.25v7.5c0 .97.78 1.75 1.75 1.75h5.5c.97 0 1.75-.78 1.75-1.75v-7.5c0-.97-.78-1.75-1.75-1.75zM7.5 6.25c0-.14.11-.25.25-.25h5.5c.14 0 .25.11.25.25v7.5q-.02.23-.25.25h-5.5a.25.25 0 0 1-.25-.25z"
        clipRule="evenodd"
      />
    </svg>
  ),
  Sun: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  ),
  Moon: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  ),
  Arrow: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  ArrowDown: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  ),
  ChevronUp: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 15l-6-6-6 6" />
    </svg>
  ),
};

// ============================================================================
// COMPONENTS
// ============================================================================

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      color: 'var(--foreground)',
      marginBottom: '16px',
      fontWeight: 500,
    }}
  >
    {children}
  </p>
);

const Button: React.FC<{
  variant: 'primary' | 'secondary';
  children: React.ReactNode;
  href?: string;
}> = ({ variant, children, href }) => {
  const baseStyles: React.CSSProperties = {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '14px',
    padding: '14px 28px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    border: variant === 'primary' ? 'none' : '1px solid var(--border)',
    background: variant === 'primary' ? 'var(--accent)' : 'transparent',
    color: variant === 'primary' ? 'white' : 'var(--foreground)',
  };

  return (
    <a href={href || '#'} style={baseStyles}>
      {children}
    </a>
  );
};

const CodeBlock: React.FC<{ filename: string; children: React.ReactNode }> = ({ filename, children }) => (
  <div
    style={{
      background: 'var(--card-bg)',
      border: '1px solid var(--border)',
      borderRadius: '12px',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--background-secondary)',
      }}
    >
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--muted)' }}>
        {filename}
      </span>
      <div style={{ display: 'flex', gap: '6px' }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--brand-clay)' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--brand-olive)' }} />
      </div>
    </div>
    <div
      style={{
        padding: '20px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '13px',
        lineHeight: 1.7,
        overflowX: 'auto',
      }}
    >
      {children}
    </div>
  </div>
);

const CodeLine: React.FC<{ num: number; children: React.ReactNode }> = ({ num, children }) => (
  <div style={{ display: 'flex' }}>
    <span
      style={{
        width: '28px',
        color: 'var(--muted)',
        opacity: 0.5,
        userSelect: 'none',
        flexShrink: 0,
      }}
    >
      {num}
    </span>
    <span>{children}</span>
  </div>
);

const Kw: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: 'var(--accent)' }}>{children}</span>
);

const Str: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: 'var(--brand-olive)' }}>{children}</span>
);

const Fn: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: 'var(--brand-heather)' }}>{children}</span>
);

const Typ: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: 'var(--accent-secondary)' }}>{children}</span>
);

const Cmt: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: 'var(--muted)' }}>{children}</span>
);

const ComparisonIndicator: React.FC<{
  data: string | { type: 'check' | 'cross' | 'partial'; label?: string };
}> = ({ data }) => {
  if (typeof data === 'string') {
    return <span>{data}</span>;
  }

  const icons = {
    check: { symbol: '✓', color: 'var(--brand-olive)' },
    cross: { symbol: '✗', color: 'var(--muted)' },
    partial: { symbol: '◐', color: 'var(--brand-clay)' },
  };

  const { symbol, color } = icons[data.type];

  return (
    <span>
      <span style={{ color }}>{symbol}</span>
      {data.label && <span style={{ marginLeft: '6px' }}>{data.label}</span>}
    </span>
  );
};

// ============================================================================
// SECTIONS
// ============================================================================

const Header: React.FC<{ theme: string; toggleTheme: () => void }> = ({ theme, toggleTheme }) => (
  <header
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 32px',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      background: 'var(--background)',
      zIndex: 100,
    }}
  >
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '14px',
        color: 'var(--muted)',
      }}
    >
      <span style={{ color: 'var(--accent)', fontSize: '18px' }}>⬡</span>
      <span>/</span>
      <span style={{ color: 'var(--foreground)' }}>agents-sdk</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
      <nav style={{ display: 'flex', gap: '24px' }}>
        {['Docs', 'Examples', 'crates.io', 'GitHub'].map((link) => (
          <a
            key={link}
            href="#"
            style={{
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '14px',
              transition: 'color 0.2s',
            }}
          >
            {link}
          </a>
        ))}
      </nav>
      <button
        onClick={toggleTheme}
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          background: 'transparent',
          border: '1px solid var(--border)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--muted)',
          transition: 'all 0.2s',
        }}
      >
        {theme === 'dark' ? <Icons.Sun /> : <Icons.Moon />}
      </button>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section
    style={{
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      gap: '48px',
      padding: '64px 0 48px',
      alignItems: 'start',
    }}
  >
    <div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          lineHeight: 1.15,
          letterSpacing: '-0.5px',
          whiteSpace: 'pre',
          userSelect: 'none',
          position: 'relative',
        }}
      >
        <span style={{ color: 'var(--muted)', opacity: 0.4 }}>
          {`█████╗  ██████╗ ███████╗███╗   ██╗████████╗███████╗
██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝██╔════╝
███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   ███████╗
██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   ╚════██║
██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   ███████║
╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝`}
        </span>
        <span style={{ position: 'absolute', top: 0, left: 0, color: 'var(--foreground)' }}>
          {`█████╗  ██████╗ ███████╗███╗   ██╗████████╗███████╗
██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝██╔════╝
███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║   ███████╗
██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║   ╚════██║
██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║   ███████║
╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝`}
        </span>
      </div>
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: 'var(--accent)',
          marginTop: '16px',
          fontWeight: 500,
        }}
      >
        A Rust SDK for AI Agents
      </p>
    </div>
    <div style={{ paddingTop: '8px' }}>
      <p
        style={{
          fontSize: '26px',
          lineHeight: 1.4,
          color: 'var(--foreground-secondary)',
          letterSpacing: '-0.3px',
          maxWidth: '580px',
        }}
      >
        <strong style={{ color: 'var(--foreground)', fontWeight: 600 }}>Type-safe, async-first primitives</strong> for
        building production AI agents. Orchestrate models, define tools, and manage state with zero runtime overhead.
      </p>
    </div>
  </section>
);

const InstallSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('cargo add agents-sdk');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '64px',
        padding: '48px 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div>
        <SectionLabel>Add to Cargo.toml</SectionLabel>
        <div
          style={{
            background: 'var(--card-bg)',
            borderRadius: '8px',
            padding: '14px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: '380px',
            border: '1px solid var(--border)',
          }}
        >
          <code style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', color: 'var(--foreground)' }}>
            <span style={{ color: 'var(--muted)' }}>$</span> cargo add{' '}
            <span style={{ color: 'var(--accent)' }}>agents-sdk</span>
          </code>
          <button
            onClick={handleCopy}
            style={{
              background: 'none',
              border: 'none',
              color: copied ? 'var(--brand-olive)' : 'var(--muted)',
              cursor: 'pointer',
              padding: '4px',
              transition: 'color 0.2s',
            }}
          >
            <Icons.Copy />
          </button>
        </div>
      </div>
      <div>
        <SectionLabel>Works with these providers</SectionLabel>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '80px',
              background: 'linear-gradient(to right, var(--background), transparent)',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '80px',
              background: 'linear-gradient(to left, var(--background), transparent)',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              display: 'flex',
              gap: '16px',
              overflowX: 'auto',
              scrollbarWidth: 'none',
              padding: '4px 0',
            }}
          >
            {providers.map((provider) => (
              <div
                key={provider.name}
                style={{
                  flexShrink: 0,
                  width: '72px',
                  height: '72px',
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  color: 'var(--muted)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '28px', height: '28px', opacity: 0.7 }}>
                  <circle cx="12" cy="12" r="10" />
                </svg>
                {provider.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection: React.FC = () => (
  <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border)' }}>
    <SectionLabel>Why agents-sdk</SectionLabel>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1px',
        background: 'var(--border)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        overflow: 'hidden',
        marginTop: '32px',
      }}
    >
      {features.map((feature, idx) => (
        <div
          key={idx}
          style={{
            background: 'var(--background)',
            padding: '32px',
            transition: 'background 0.2s',
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '16px' }}>{feature.icon}</div>
          <h3
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '14px',
              fontWeight: 500,
              marginBottom: '8px',
              color: 'var(--foreground)',
            }}
          >
            {feature.title}
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.5 }}>{feature.description}</p>
        </div>
      ))}
    </div>
  </section>
);

const BenchmarksSection: React.FC = () => (
  <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
      <SectionLabel>Performance</SectionLabel>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--muted)' }}>
        Measured on M3 Max, 64GB RAM · Claude Sonnet 4 · 1000 iterations
      </span>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
      {benchmarks.map((benchmark, idx) => (
        <div
          key={idx}
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '28px',
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: 'var(--muted)',
              marginBottom: '8px',
            }}
          >
            {benchmark.label}
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '36px',
              fontWeight: 600,
              color: 'var(--foreground)',
              marginBottom: '4px',
            }}
          >
            {benchmark.value}
            <span style={{ fontSize: '16px', color: 'var(--muted)', fontWeight: 400 }}>{benchmark.unit}</span>
          </div>
          <div
            style={{
              fontSize: '13px',
              color: 'var(--brand-olive)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Icons.ChevronUp />
            {benchmark.comparison}
          </div>

          <div style={{ marginTop: '24px' }}>
            {benchmark.bars.map((bar, barIdx) => (
              <div
                key={barIdx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr 60px',
                  gap: '12px',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--muted)' }}>
                  {bar.name}
                </span>
                <div
                  style={{
                    height: '8px',
                    background: 'var(--background-secondary)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${bar.percentage}%`,
                      borderRadius: '4px',
                      background:
                        bar.variant === 'agents-sdk'
                          ? 'var(--accent)'
                          : bar.variant === 'langchain'
                            ? 'var(--brand-clay)'
                            : 'var(--brand-heather)',
                      transition: 'width 0.5s ease-out',
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '12px',
                    color: 'var(--foreground-secondary)',
                    textAlign: 'right',
                  }}
                >
                  {bar.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const ArchitectureSection: React.FC = () => (
  <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border)' }}>
    <SectionLabel>Architecture</SectionLabel>
    <div
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '48px',
        marginTop: '32px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px', margin: '0 auto' }}>
        {architectureLayers.map((layer, layerIdx) => (
          <React.Fragment key={layerIdx}>
            <div style={{ display: 'flex', alignItems: 'stretch', gap: '12px' }}>
              <div
                style={{
                  width: '120px',
                  flexShrink: 0,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  color: 'var(--muted)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {layer.label}
              </div>
              <div style={{ flex: 1, display: 'flex', gap: '8px' }}>
                {layer.boxes.map((box, boxIdx) => (
                  <div
                    key={boxIdx}
                    style={{
                      flex: 1,
                      background: box.highlight ? 'rgba(224, 122, 107, 0.1)' : 'var(--background)',
                      border: `1px solid ${box.highlight ? 'var(--accent)' : 'var(--border)'}`,
                      borderRadius: '8px',
                      padding: '16px 20px',
                      textAlign: 'center',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '13px',
                      color: 'var(--foreground)',
                      transition: 'all 0.2s',
                    }}
                  >
                    {box.name}
                    <small style={{ display: 'block', fontSize: '10px', color: 'var(--muted)', marginTop: '4px' }}>
                      {box.sub}
                    </small>
                  </div>
                ))}
              </div>
            </div>
            {layerIdx < architectureLayers.length - 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0', color: 'var(--muted)' }}>
                <Icons.ArrowDown />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '32px',
          marginTop: '32px',
          paddingTop: '24px',
          borderTop: '1px solid var(--border)',
        }}
      >
        {[
          { color: 'var(--accent)', label: 'Core SDK (always included)' },
          { color: 'var(--brand-heather)', label: 'Feature-gated providers' },
          { color: 'var(--brand-olive)', label: 'Optional storage backends' },
        ].map((item, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--muted)' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '4px', background: item.color }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ComparisonSection: React.FC = () => (
  <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border)' }}>
    <SectionLabel>How we compare</SectionLabel>
    <div style={{ marginTop: '32px', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead>
          <tr>
            {['Feature', 'agents-sdk', 'LangChain (Python)', 'LlamaIndex', 'Rig (Rust)'].map((header, idx) => (
              <th
                key={header}
                style={{
                  textAlign: 'left',
                  padding: '16px 20px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  color: idx === 1 ? 'var(--accent)' : 'var(--muted)',
                  borderBottom: '1px solid var(--border)',
                  background: idx === 1 ? 'rgba(224, 122, 107, 0.08)' : 'var(--card-bg)',
                  borderRadius: idx === 0 ? '8px 0 0 0' : idx === 4 ? '0 8px 0 0' : '0',
                }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparisonData.map((row, rowIdx) => (
            <tr key={rowIdx}>
              <td
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--border)',
                  fontWeight: 500,
                  color: 'var(--foreground)',
                }}
              >
                {row.feature}
              </td>
              <td
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--border)',
                  background: 'rgba(224, 122, 107, 0.04)',
                  color: 'var(--foreground-secondary)',
                }}
              >
                <ComparisonIndicator data={row.agentsSdk} />
              </td>
              <td style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', color: 'var(--foreground-secondary)' }}>
                <ComparisonIndicator data={row.langchain} />
              </td>
              <td style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', color: 'var(--foreground-secondary)' }}>
                <ComparisonIndicator data={row.llamaindex} />
              </td>
              <td style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', color: 'var(--foreground-secondary)' }}>
                <ComparisonIndicator data={row.rig} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

const ChangelogSection: React.FC = () => (
  <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
      <SectionLabel>Releases</SectionLabel>
      <a
        href="#"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: 'var(--muted)',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'color 0.2s',
        }}
      >
        View full changelog
        <Icons.Arrow />
      </a>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {changelog.map((entry, idx) => (
        <div
          key={idx}
          style={{
            display: 'grid',
            gridTemplateColumns: '140px 80px 1fr',
            gap: '24px',
            padding: '24px',
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            transition: 'border-color 0.2s',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '18px',
                fontWeight: 600,
                color: 'var(--foreground)',
              }}
            >
              {entry.version}
            </div>
            <small style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px', display: 'block' }}>
              {entry.date}
            </small>
          </div>
          <span
            style={{
              height: 'fit-content',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              padding: '6px 10px',
              borderRadius: '6px',
              background:
                entry.tag === 'latest'
                  ? 'rgba(224, 122, 107, 0.15)'
                  : entry.tag === 'stable'
                    ? 'rgba(139, 155, 122, 0.15)'
                    : 'rgba(155, 138, 166, 0.15)',
              color:
                entry.tag === 'latest'
                  ? 'var(--accent)'
                  : entry.tag === 'stable'
                    ? 'var(--brand-olive)'
                    : 'var(--brand-heather)',
            }}
          >
            {entry.tag}
          </span>
          <div>
            <h4 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px', color: 'var(--foreground)' }}>
              {entry.title}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {entry.changes.map((change, changeIdx) => (
                <li
                  key={changeIdx}
                  style={{
                    fontSize: '14px',
                    color: 'var(--muted)',
                    paddingLeft: '16px',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0, color: 'var(--accent-secondary)' }}>→</span>
                  {change}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const CodeSection: React.FC = () => (
  <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border)' }}>
    <SectionLabel>Quick Start</SectionLabel>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginTop: '32px' }}>
      <CodeBlock filename="main.rs">
        <CodeLine num={1}>
          <Kw>use</Kw> agents_sdk::{'{'}Agent, Tool{'}'};
        </CodeLine>
        <CodeLine num={2}></CodeLine>
        <CodeLine num={3}>
          <Cmt>// Define a tool with derive macro</Cmt>
        </CodeLine>
        <CodeLine num={4}>
          #[<Fn>derive</Fn>(Tool)]
        </CodeLine>
        <CodeLine num={5}>
          <Kw>struct</Kw> <Typ>SearchTool</Typ> {'{'}
        </CodeLine>
        <CodeLine num={6}>
          {'    '}query: <Typ>String</Typ>,
        </CodeLine>
        <CodeLine num={7}>{'}'};</CodeLine>
        <CodeLine num={8}></CodeLine>
        <CodeLine num={9}>
          #[<Fn>tokio::main</Fn>]
        </CodeLine>
        <CodeLine num={10}>
          <Kw>async fn</Kw> <Fn>main</Fn>() -{'>'} <Typ>Result</Typ>
          {'<'}(){'>'}
          {'{'}
        </CodeLine>
        <CodeLine num={11}>
          {'    '}
          <Kw>let</Kw> agent = Agent::builder()
        </CodeLine>
        <CodeLine num={12}>
          {'        '}.<Fn>model</Fn>(<Str>"claude-sonnet-4"</Str>)
        </CodeLine>
        <CodeLine num={13}>
          {'        '}.<Fn>tool</Fn>(SearchTool::default())
        </CodeLine>
        <CodeLine num={14}>
          {'        '}.<Fn>build</Fn>()?;
        </CodeLine>
        <CodeLine num={15}></CodeLine>
        <CodeLine num={16}>
          {'    '}
          <Kw>let</Kw> response = agent
        </CodeLine>
        <CodeLine num={17}>
          {'        '}.<Fn>run</Fn>(<Str>"Find recent Rust news"</Str>)
        </CodeLine>
        <CodeLine num={18}>
          {'        '}.<Kw>await</Kw>?;
        </CodeLine>
        <CodeLine num={19}></CodeLine>
        <CodeLine num={20}>
          {'    '}
          <Fn>println!</Fn>(<Str>"{'{}'}"</Str>, response);
        </CodeLine>
        <CodeLine num={21}>
          {'    '}
          <Typ>Ok</Typ>(())
        </CodeLine>
        <CodeLine num={22}>{'}'}</CodeLine>
      </CodeBlock>

      <CodeBlock filename="Cargo.toml">
        <CodeLine num={1}>[package]</CodeLine>
        <CodeLine num={2}>
          name = <Str>"my-agent"</Str>
        </CodeLine>
        <CodeLine num={3}>
          version = <Str>"0.1.0"</Str>
        </CodeLine>
        <CodeLine num={4}>
          edition = <Str>"2024"</Str>
        </CodeLine>
        <CodeLine num={5}></CodeLine>
        <CodeLine num={6}>[dependencies]</CodeLine>
        <CodeLine num={7}>
          agents-sdk = <Str>"0.4"</Str>
        </CodeLine>
        <CodeLine num={8}>
          tokio = {'{'} version = <Str>"1"</Str>, features = [<Str>"full"</Str>] {'}'}
        </CodeLine>
        <CodeLine num={9}></CodeLine>
        <CodeLine num={10}>
          <Cmt># Optional: enable specific providers</Cmt>
        </CodeLine>
        <CodeLine num={11}>[features]</CodeLine>
        <CodeLine num={12}>
          default = [<Str>"anthropic"</Str>]
        </CodeLine>
        <CodeLine num={13}>anthropic = []</CodeLine>
        <CodeLine num={14}>openai = []</CodeLine>
        <CodeLine num={15}>ollama = []</CodeLine>
      </CodeBlock>
    </div>
  </section>
);

const CTASection: React.FC = () => (
  <section style={{ padding: '80px 0', textAlign: 'center' }}>
    <h2 style={{ fontSize: '36px', fontWeight: 600, marginBottom: '16px', letterSpacing: '-0.5px' }}>
      Start building agents
    </h2>
    <p
      style={{
        fontSize: '17px',
        color: 'var(--muted)',
        marginBottom: '32px',
        maxWidth: '480px',
        marginLeft: 'auto',
        marginRight: 'auto',
      }}
    >
      Read the docs, explore examples, or dive straight into the code.
    </p>
    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
      <Button variant="primary" href="#">
        Get Started
        <Icons.Arrow />
      </Button>
      <Button variant="secondary" href="#">
        View on GitHub
      </Button>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer
    style={{
      borderTop: '1px solid var(--border)',
      padding: '32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '13px',
      color: 'var(--muted)',
    }}
  >
    <div>© 2026 Recursive Labs</div>
    <div style={{ display: 'flex', gap: '24px' }}>
      {['Docs', 'crates.io', 'GitHub', 'Discord'].map((link) => (
        <a
          key={link}
          href="#"
          style={{
            color: 'var(--muted)',
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
        >
          {link}
        </a>
      ))}
    </div>
  </footer>
);

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function AgentsSDKPage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--foreground)' }}>
        <Header theme={theme} toggleTheme={toggleTheme} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
          <Hero />
          <InstallSection />
          <FeaturesSection />
          <BenchmarksSection />
          <ArchitectureSection />
          <ComparisonSection />
          <ChangelogSection />
          <CodeSection />
          <CTASection />
        </div>
        <Footer />
      </div>
    </>
  );
}
