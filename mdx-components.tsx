import type { MDXComponents } from "mdx/types";
import Link from "next/link";

function Heading1({ children, ...props }: React.ComponentPropsWithoutRef<"h1">): React.JSX.Element {
  return (
    <h1
      className="text-3xl font-bold tracking-tight text-foreground mb-4 mt-8 scroll-mt-20"
      {...props}
    >
      {children}
    </h1>
  );
}

function Heading2({ children, ...props }: React.ComponentPropsWithoutRef<"h2">): React.JSX.Element {
  return (
    <h2
      className="text-2xl font-semibold tracking-tight text-foreground mb-3 mt-6 scroll-mt-20"
      {...props}
    >
      {children}
    </h2>
  );
}

function Heading3({ children, ...props }: React.ComponentPropsWithoutRef<"h3">): React.JSX.Element {
  return (
    <h3
      className="text-xl font-semibold text-foreground mb-2 mt-4 scroll-mt-20"
      {...props}
    >
      {children}
    </h3>
  );
}

function Paragraph({ children, ...props }: React.ComponentPropsWithoutRef<"p">): React.JSX.Element {
  return (
    <p className="text-foreground-secondary leading-relaxed mb-4" {...props}>
      {children}
    </p>
  );
}

function Anchor({ href, children, ...props }: React.ComponentPropsWithoutRef<"a">): React.JSX.Element {
  const isExternal = href?.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        className="text-accent underline underline-offset-4 hover:text-accent/80 transition-colors"
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href ?? "#"}
      className="text-accent underline underline-offset-4 hover:text-accent/80 transition-colors"
      {...props}
    >
      {children}
    </Link>
  );
}

function Code({ children, ...props }: React.ComponentPropsWithoutRef<"code">): React.JSX.Element {
  return (
    <code
      className="font-mono text-sm bg-background-secondary px-1.5 py-0.5 rounded"
      {...props}
    >
      {children}
    </code>
  );
}

function Pre({ children, ...props }: React.ComponentPropsWithoutRef<"pre">): React.JSX.Element {
  return (
    <pre
      className="bg-card-bg border border-border rounded-lg p-4 overflow-x-auto my-4 font-mono text-sm"
      {...props}
    >
      {children}
    </pre>
  );
}

function UnorderedList({ children, ...props }: React.ComponentPropsWithoutRef<"ul">): React.JSX.Element {
  return (
    <ul className="list-disc list-inside space-y-2 mb-4 text-foreground-secondary" {...props}>
      {children}
    </ul>
  );
}

function OrderedList({ children, ...props }: React.ComponentPropsWithoutRef<"ol">): React.JSX.Element {
  return (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-foreground-secondary" {...props}>
      {children}
    </ol>
  );
}

function ListItem({ children, ...props }: React.ComponentPropsWithoutRef<"li">): React.JSX.Element {
  return (
    <li className="leading-relaxed" {...props}>
      {children}
    </li>
  );
}

function Blockquote({ children, ...props }: React.ComponentPropsWithoutRef<"blockquote">): React.JSX.Element {
  return (
    <blockquote
      className="border-l-4 border-accent pl-4 italic text-muted my-4"
      {...props}
    >
      {children}
    </blockquote>
  );
}

function HorizontalRule(props: React.ComponentPropsWithoutRef<"hr">): React.JSX.Element {
  return <hr className="border-border my-8" {...props} />;
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: Heading1,
    h2: Heading2,
    h3: Heading3,
    p: Paragraph,
    a: Anchor,
    code: Code,
    pre: Pre,
    ul: UnorderedList,
    ol: OrderedList,
    li: ListItem,
    blockquote: Blockquote,
    hr: HorizontalRule,
    ...components,
  };
}
