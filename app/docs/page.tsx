import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Zap,
  Shield,
  Puzzle,
  Cpu,
  Wrench,
  Database,
  Terminal,
  Users,
  BookOpen,
} from 'lucide-react';

function GitHubIcon({ className }: { className?: string }): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: 'Documentation | AgentSDK',
  description:
    'Learn how to build AI agents with AgentSDK. Type-safe, async-first primitives for Rust.',
};

export default function DocsPage(): React.JSX.Element {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div>
        <p className="section-label mb-4">Documentation</p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-4">
          Introduction to AgentSDK
        </h1>
        <p className="text-lg text-muted leading-relaxed max-w-3xl">
          AgentSDK is a Rust framework for building AI agents that can reason, use tools, and
          interact with the world. Built with type safety and performance in mind.
        </p>
      </div>

      {/* Overview Section */}
      <section>
        <h2 id="overview" className="text-2xl font-semibold text-foreground mb-4">
          Overview
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          AgentSDK provides a composable, type-safe foundation for building AI-powered applications.
          Whether you&apos;re creating a simple chatbot or a complex multi-agent system, AgentSDK
          gives you the primitives you need without sacrificing performance or safety.
        </p>
        <div className="rounded-xl border border-border bg-card-bg p-6">
          <p className="text-sm text-foreground-secondary leading-relaxed">
            The SDK is designed around three core principles:{' '}
            <strong className="text-foreground">type safety</strong> to catch errors at compile
            time, <strong className="text-foreground">async-first</strong> architecture for
            efficient I/O, and <strong className="text-foreground">extensibility</strong> so you can
            integrate any model provider or tool.
          </p>
        </div>
      </section>

      {/* Key Features Section */}
      <section>
        <h2 id="key-features" className="text-2xl font-semibold text-foreground mb-6">
          Key Features
        </h2>

        <div className="space-y-8">
          <div>
            <h3
              id="type-safety"
              className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
            >
              <Shield className="h-5 w-5 text-accent" />
              Type Safety
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Leverage Rust&apos;s type system to define tool schemas, validate inputs, and ensure
              correct usage at compile time. No more runtime surprises from malformed JSON or
              unexpected API responses.
            </p>
            <div className="rounded-lg bg-card-bg border border-border p-4 font-mono text-sm">
              <div className="text-muted mb-1">
                {'// Define tools with compile-time validation'}
              </div>
              <div className="text-foreground">
                <span className="text-accent">#[derive(Tool)]</span>
              </div>
              <div className="text-foreground">
                <span className="text-muted">struct</span> Calculator {'{'} ... {'}'}
              </div>
            </div>
          </div>

          <div>
            <h3
              id="async-first"
              className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
            >
              <Zap className="h-5 w-5 text-accent" />
              Async First
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Built on Tokio for high-performance async I/O. Handle thousands of concurrent agent
              sessions without blocking. Perfect for real-time applications and high-throughput
              services.
            </p>
            <div className="rounded-lg bg-card-bg border border-border p-4 font-mono text-sm">
              <div className="text-foreground">
                <span className="text-muted">let</span> response = agent
              </div>
              <div className="text-foreground pl-4">
                .<span className="text-accent">run</span>(
                <span className="text-green-600">&quot;What is 2 + 2?&quot;</span>)
              </div>
              <div className="text-foreground pl-4">
                .<span className="text-muted">await</span>?;
              </div>
            </div>
          </div>

          <div>
            <h3
              id="extensible-tools"
              className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
            >
              <Puzzle className="h-5 w-5 text-accent" />
              Extensible Tools
            </h3>
            <p className="text-muted leading-relaxed">
              Create custom tools with a simple trait implementation. The SDK handles serialization,
              validation, and error handling automatically. Integrate with any external API or
              service.
            </p>
          </div>
        </div>
      </section>

      {/* Installation Section */}
      <section>
        <h2 id="installation" className="text-2xl font-semibold text-foreground mb-4">
          Installation
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          Add AgentSDK to your Rust project using Cargo. The SDK requires Rust 1.75 or later.
        </p>
        <div className="rounded-lg bg-card-bg border border-border p-4 font-mono text-sm mb-4">
          <div className="text-muted mb-2"># Add to your project</div>
          <div className="text-foreground">
            <span className="text-muted">$</span> cargo add{' '}
            <span className="text-accent">agents-sdk</span>
          </div>
        </div>
        <div className="rounded-lg bg-card-bg border border-border p-4 font-mono text-sm">
          <div className="text-muted mb-2"># Or add to Cargo.toml manually</div>
          <div className="text-foreground">[dependencies]</div>
          <div className="text-foreground">
            agents-sdk = <span className="text-green-600">&quot;0.1&quot;</span>
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
      <section>
        <h2 id="quick-start" className="text-2xl font-semibold text-foreground mb-4">
          Quick Start
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          Get up and running with a minimal agent in just a few lines of code.
        </p>
        <div className="rounded-lg bg-card-bg border border-border p-4 font-mono text-sm overflow-x-auto">
          <pre className="text-foreground">
            {`use agents_sdk::prelude::*;

#[tokio::main]
async fn main() -> Result<()> {
    let agent = Agent::builder()
        .provider(Claude::new())
        .system("You are a helpful assistant.")
        .build()?;

    let response = agent
        .run("Hello, world!")
        .await?;

    println!("{}", response.text());
    Ok(())
}`}
          </pre>
        </div>
      </section>

      {/* Core Concepts Section */}
      <section>
        <h2 id="core-concepts" className="text-2xl font-semibold text-foreground mb-6">
          Core Concepts
        </h2>
        <p className="text-muted leading-relaxed mb-8">
          Understanding these fundamental concepts will help you build effective agents.
        </p>

        <div className="space-y-8">
          <div>
            <h3
              id="agents"
              className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
            >
              <Cpu className="h-5 w-5 text-accent" />
              Agents
            </h3>
            <p className="text-muted leading-relaxed">
              Agents are the core abstraction in AgentSDK. They combine a model provider, system
              prompt, and optional tools into a single entity that can process user inputs and
              generate responses. Agents can be configured with different behaviors, memory
              strategies, and tool sets.
            </p>
          </div>

          <div>
            <h3
              id="tools"
              className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
            >
              <Wrench className="h-5 w-5 text-accent" />
              Tools
            </h3>
            <p className="text-muted leading-relaxed">
              Tools extend agent capabilities by providing structured interfaces to external
              functionality. Whether it&apos;s a calculator, web search, or database query, tools
              let agents take actions in the real world. The SDK validates tool inputs and outputs
              automatically.
            </p>
          </div>

          <div>
            <h3
              id="providers"
              className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
            >
              <Database className="h-5 w-5 text-accent" />
              Providers
            </h3>
            <p className="text-muted leading-relaxed">
              Providers are adapters for different AI model backends. AgentSDK ships with built-in
              support for Claude, OpenAI, and local models via Ollama. The provider interface is
              simple enough that you can add support for any model API.
            </p>
          </div>

          <div>
            <h3
              id="memory"
              className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2"
            >
              <Terminal className="h-5 w-5 text-accent" />
              Memory
            </h3>
            <p className="text-muted leading-relaxed">
              Memory systems allow agents to maintain context across conversations. From simple
              sliding window buffers to sophisticated vector stores, AgentSDK provides flexible
              memory abstractions that can be customized to your use case.
            </p>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section>
        <h2 id="examples" className="text-2xl font-semibold text-foreground mb-6">
          Examples
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          Explore these examples to see AgentSDK in action across different use cases.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="https://github.com/Recusive/agentsdk/tree/main/examples/chatbot"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
          >
            <h3 className="font-semibold text-foreground mb-2">Simple Chatbot</h3>
            <p className="text-sm text-muted mb-4">
              A basic conversational agent with memory and streaming responses.
            </p>
            <span className="inline-flex items-center gap-1 text-sm text-accent">
              View Example <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="https://github.com/Recusive/agentsdk/tree/main/examples/code-assistant"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
          >
            <h3 className="font-semibold text-foreground mb-2">Code Assistant</h3>
            <p className="text-sm text-muted mb-4">
              An agent that can read, write, and execute code with file system tools.
            </p>
            <span className="inline-flex items-center gap-1 text-sm text-accent">
              View Example <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="https://github.com/Recusive/agentsdk/tree/main/examples/rag"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
          >
            <h3 className="font-semibold text-foreground mb-2">RAG Pipeline</h3>
            <p className="text-sm text-muted mb-4">
              Retrieval-augmented generation with vector search and document ingestion.
            </p>
            <span className="inline-flex items-center gap-1 text-sm text-accent">
              View Example <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </Link>

          <Link
            href="https://github.com/Recusive/agentsdk/tree/main/examples/multi-agent"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
          >
            <h3 className="font-semibold text-foreground mb-2">Multi-Agent System</h3>
            <p className="text-sm text-muted mb-4">
              Multiple specialized agents collaborating on complex tasks.
            </p>
            <span className="inline-flex items-center gap-1 text-sm text-accent">
              View Example <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* Community Section */}
      <section>
        <h2 id="community" className="text-2xl font-semibold text-foreground mb-6">
          Community
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          Join the growing AgentSDK community to get help, share ideas, and contribute.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="https://github.com/Recusive/agentsdk"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
          >
            <div className="flex items-center gap-3 mb-3">
              <GitHubIcon className="h-5 w-5 text-muted group-hover:text-accent transition-colors" />
              <h3 className="font-semibold text-foreground">GitHub</h3>
            </div>
            <p className="text-sm text-muted">
              Star the repo, report issues, and contribute to the codebase.
            </p>
          </Link>

          <Link
            href="https://discord.gg/agentsdk"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-background p-6 transition-colors hover:border-accent/50"
          >
            <div className="flex items-center gap-3 mb-3">
              <Users className="h-5 w-5 text-muted group-hover:text-accent transition-colors" />
              <h3 className="font-semibold text-foreground">Discord</h3>
            </div>
            <p className="text-sm text-muted">
              Chat with other developers and get help from the community.
            </p>
          </Link>
        </div>
      </section>

      {/* Next Steps Section */}
      <section>
        <h2 id="next-steps" className="text-2xl font-semibold text-foreground mb-6">
          Next Steps
        </h2>
        <p className="text-muted leading-relaxed mb-6">
          Ready to dive deeper? Here are some recommended paths to continue learning.
        </p>
        <div className="space-y-4">
          <Link
            href="/docs/installation"
            className="group flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-accent/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Terminal className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Installation Guide</h3>
              <p className="text-sm text-muted">Set up your development environment</p>
            </div>
            <ArrowRight
              className="h-4 w-4 text-muted group-hover:text-accent transition-colors"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/docs/quickstart"
            className="group flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-accent/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Zap className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Quick Start Tutorial</h3>
              <p className="text-sm text-muted">Build your first agent in 5 minutes</p>
            </div>
            <ArrowRight
              className="h-4 w-4 text-muted group-hover:text-accent transition-colors"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/docs/agents"
            className="group flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-accent/50"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Core Concepts Deep Dive</h3>
              <p className="text-sm text-muted">Understand agents, tools, and providers</p>
            </div>
            <ArrowRight
              className="h-4 w-4 text-muted group-hover:text-accent transition-colors"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
