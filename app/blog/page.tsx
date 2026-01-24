import type { Metadata } from "next";
import Link from "next/link";

import { BlogCard } from "./BlogCard";
import { BlogList } from "./BlogList";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "News, updates, and insights about AgentSDK and the AI agents ecosystem.",
};

interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    slug: "introducing-agents-sdk",
    title: "Introducing AgentSDK: A New Standard for AI Agents in Rust",
    description:
      "We're excited to announce AgentSDK, a type-safe, async-first SDK for building production AI agents in Rust.",
    date: "2026-01-20",
    author: "Recursive Labs",
    tags: ["announcement", "release"],
  },
  {
    slug: "multi-model-routing",
    title: "Multi-Model Routing: Intelligent Task Distribution",
    description:
      "Learn how to leverage AgentSDK's built-in routing system to distribute tasks across multiple LLM providers.",
    date: "2026-01-15",
    author: "Engineering Team",
    tags: ["tutorial", "architecture"],
  },
  {
    slug: "performance-benchmarks",
    title: "Why Rust? Performance Benchmarks vs Python Alternatives",
    description:
      "A deep dive into the performance characteristics of AgentSDK compared to LangChain and LlamaIndex.",
    date: "2026-01-10",
    author: "Engineering Team",
    tags: ["performance", "benchmarks"],
  },
];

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

export default function BlogPage(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-4xl px-8 py-16">
        <div className="mb-12">
          <p className="section-label mb-4">Blog</p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-4">
            Latest Updates
          </h1>
          <p className="text-lg text-muted max-w-2xl">
            News, tutorials, and insights about AgentSDK and building AI agents in Rust.
          </p>
        </div>

        <BlogList posts={blogPosts} />
      </main>
    </div>
  );
}
