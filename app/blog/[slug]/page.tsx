import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  content: string;
}

const blogPosts: Record<string, BlogPost> = {
  "introducing-agents-sdk": {
    slug: "introducing-agents-sdk",
    title: "Introducing AgentSDK: A New Standard for AI Agents in Rust",
    description:
      "We're excited to announce AgentSDK, a type-safe, async-first SDK for building production AI agents in Rust.",
    date: "2026-01-20",
    author: "Recursive Labs",
    content: `
We're thrilled to announce AgentSDK, a new Rust SDK designed from the ground up for building production-grade AI agents.

## Why Rust?

When we started building AI agents at Recursive Labs, we quickly hit the limitations of existing Python-based solutions. Cold start times of 100ms+, memory usage in the hundreds of megabytes, and the constant fear of runtime type errors made it clear we needed a better foundation.

Rust offered us everything we needed:
- **Zero-cost abstractions** that compile down to highly optimized code
- **Memory safety** without garbage collection overhead
- **Fearless concurrency** with async/await and the tokio runtime
- **Compile-time guarantees** that catch errors before they reach production

## Key Features

AgentSDK v0.4 includes:

1. **Type-safe tool definitions** with derive macros
2. **Multi-model routing** with automatic fallbacks
3. **Built-in observability** via the tracing ecosystem
4. **Streaming responses** with backpressure handling

## Getting Started

Add AgentSDK to your Cargo.toml:

\`\`\`toml
[dependencies]
agents-sdk = "0.4"
\`\`\`

Then define your first agent:

\`\`\`rust
use agents_sdk::{Agent, Tool};

#[derive(Tool)]
struct SearchTool {
    query: String,
}

#[tokio::main]
async fn main() -> Result<()> {
    let agent = Agent::builder()
        .model("claude-sonnet-4")
        .tool(SearchTool::default())
        .build()?;

    let response = agent
        .run("Find recent Rust news")
        .await?;

    println!("{}", response);
    Ok(())
}
\`\`\`

## What's Next

We're actively working on v0.5 which will include multi-agent orchestration, enabling agents to communicate and delegate tasks to each other.

Stay tuned for more updates, and check out our [documentation](/docs) to get started today!
    `.trim(),
  },
  "multi-model-routing": {
    slug: "multi-model-routing",
    title: "Multi-Model Routing: Intelligent Task Distribution",
    description:
      "Learn how to leverage AgentSDK's built-in routing system to distribute tasks across multiple LLM providers.",
    date: "2026-01-15",
    author: "Engineering Team",
    content: `
One of the most powerful features in AgentSDK v0.4 is the multi-model routing system. This guide will show you how to leverage it effectively.

## Why Multi-Model Routing?

Different LLM providers excel at different tasks. Claude is excellent for complex reasoning, GPT-4 handles creative tasks well, and local models can handle simple queries with zero latency.

AgentSDK's Router trait lets you define custom routing logic to automatically select the best model for each task.

## Basic Routing

\`\`\`rust
use agents_sdk::{Agent, Router, Model};

struct CostAwareRouter;

impl Router for CostAwareRouter {
    fn select(&self, task: &Task) -> Model {
        match task.complexity() {
            Complexity::Simple => Model::Ollama("llama2"),
            Complexity::Medium => Model::Anthropic("claude-haiku"),
            Complexity::Complex => Model::Anthropic("claude-sonnet-4"),
        }
    }
}
\`\`\`

## Automatic Fallbacks

Configure fallback chains for resilience:

\`\`\`rust
let agent = Agent::builder()
    .model("claude-sonnet-4")
    .fallback("gpt-4")
    .fallback("llama2")
    .build()?;
\`\`\`

If Claude is unavailable, the agent automatically tries GPT-4, then falls back to local Llama2.

Check out the [routing documentation](/docs) for more advanced patterns.
    `.trim(),
  },
  "performance-benchmarks": {
    slug: "performance-benchmarks",
    title: "Why Rust? Performance Benchmarks vs Python Alternatives",
    description:
      "A deep dive into the performance characteristics of AgentSDK compared to LangChain and LlamaIndex.",
    date: "2026-01-10",
    author: "Engineering Team",
    content: `
We often get asked: why build an AI agent framework in Rust? The answer is performance.

## Benchmark Methodology

We tested three common operations across AgentSDK, LangChain, and LlamaIndex:
- Cold start time
- Memory usage at idle
- Throughput (requests per second)

All tests were run on an M3 Max MacBook Pro with 64GB RAM, using Claude Sonnet 4 as the backing model.

## Results

### Cold Start Latency
- AgentSDK: **2.3ms**
- LlamaIndex: 89ms
- LangChain: 108ms

That's a **47x improvement** over LangChain.

### Memory Usage
- AgentSDK: **12MB**
- LlamaIndex: 164MB
- LangChain: 218MB

AgentSDK uses **18x less memory** than LangChain.

### Throughput
- AgentSDK: **8,400 req/s**
- LlamaIndex: 920 req/s
- LangChain: 680 req/s

AgentSDK achieves **12x higher throughput**.

## Why The Difference?

The performance gap comes down to fundamental architectural differences:

1. **No runtime type checking** - Rust catches errors at compile time
2. **No garbage collection** - Predictable memory management
3. **Zero-cost abstractions** - Traits compile to static dispatch
4. **Native async** - tokio provides efficient green threads

## Conclusion

If you're building AI agents at scale, these performance characteristics matter. Check out our [getting started guide](/docs) to try AgentSDK today.
    `.trim(),
  },
};

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = blogPosts[resolvedParams.slug];

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
  };
}

export function generateStaticParams(): Array<{ slug: string }> {
  return Object.keys(blogPosts).map((slug) => ({ slug }));
}

function Header(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm">
          <span className="text-accent text-lg">⬡</span>
          <span className="text-muted">/</span>
          <span className="text-foreground">agents-sdk</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/docs" className="text-muted hover:text-foreground text-sm transition-colors">
            Docs
          </Link>
          <Link href="/blog" className="text-foreground text-sm transition-colors">
            Blog
          </Link>
          <Link href="/pricing" className="text-muted hover:text-foreground text-sm transition-colors">
            Pricing
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps): Promise<React.JSX.Element> {
  const resolvedParams = await params;
  const post = blogPosts[resolvedParams.slug];

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto max-w-4xl px-8 py-16 text-center">
          <h1 className="text-4xl font-semibold text-foreground mb-4">
            Post Not Found
          </h1>
          <p className="text-muted mb-8">
            The blog post you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-3xl px-8 py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <article>
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <time dateTime={post.date} className="font-mono text-sm text-muted">
                {formatDate(post.date)}
              </time>
              <span className="text-border">•</span>
              <span className="font-mono text-sm text-muted">{post.author}</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-4">
              {post.title}
            </h1>

            <p className="text-xl text-muted leading-relaxed">
              {post.description}
            </p>
          </header>

          <div className="prose max-w-none">
            {post.content.split("\n\n").map((paragraph, index) => {
              const trimmed = paragraph.trim();

              if (trimmed.startsWith("## ")) {
                return (
                  <h2 key={index} className="text-2xl font-semibold tracking-tight text-foreground mb-3 mt-8">
                    {trimmed.slice(3)}
                  </h2>
                );
              }

              if (trimmed.startsWith("### ")) {
                return (
                  <h3 key={index} className="text-xl font-semibold text-foreground mb-2 mt-6">
                    {trimmed.slice(4)}
                  </h3>
                );
              }

              if (trimmed.startsWith("```")) {
                const lines = trimmed.split("\n");
                const code = lines.slice(1, -1).join("\n");
                return (
                  <pre key={index} className="bg-card-bg border border-border rounded-lg p-4 overflow-x-auto my-4 font-mono text-sm">
                    <code>{code}</code>
                  </pre>
                );
              }

              if (trimmed.startsWith("- ") || trimmed.startsWith("1. ")) {
                const items = trimmed.split("\n");
                const isOrdered = trimmed.startsWith("1. ");
                const ListTag = isOrdered ? "ol" : "ul";
                return (
                  <ListTag key={index} className={`${isOrdered ? "list-decimal" : "list-disc"} list-inside space-y-2 mb-4 text-foreground-secondary`}>
                    {items.map((item, itemIndex) => (
                      <li key={itemIndex} className="leading-relaxed">
                        {item.replace(/^[-\d.]+\s+/, "")}
                      </li>
                    ))}
                  </ListTag>
                );
              }

              if (trimmed) {
                return (
                  <p key={index} className="text-foreground-secondary leading-relaxed mb-4">
                    {trimmed}
                  </p>
                );
              }

              return null;
            })}
          </div>
        </article>
      </main>
    </div>
  );
}
