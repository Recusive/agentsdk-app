"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import type { Components } from "react-markdown";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({
  content,
  className = "",
}: MarkdownRendererProps): React.JSX.Element {
  const components: Components = {
    h1: ({ children, ...props }) => (
      <h1
        className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-4 mt-8 first:mt-0"
        {...props}
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2
        className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-3 mt-8 first:mt-0"
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        className="text-lg sm:text-xl font-semibold text-foreground mb-2 mt-6"
        {...props}
      >
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p className="text-muted leading-relaxed mb-4" {...props}>
        {children}
      </p>
    ),
    a: ({ href, children, ...props }) => {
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
    },
    ul: ({ children, ...props }) => (
      <ul
        className="list-disc list-inside space-y-2 mb-4 text-muted"
        {...props}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        className="list-decimal list-inside space-y-2 mb-4 text-muted"
        {...props}
      >
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="leading-relaxed" {...props}>
        {children}
      </li>
    ),
    strong: ({ children, ...props }) => (
      <strong className="font-semibold text-foreground" {...props}>
        {children}
      </strong>
    ),
    em: ({ children, ...props }) => (
      <em className="italic" {...props}>
        {children}
      </em>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="border-l-4 border-accent pl-4 italic text-muted my-4"
        {...props}
      >
        {children}
      </blockquote>
    ),
    code: ({ className, children, ...props }) => {
      const isCodeBlock = className?.includes("language-");
      if (isCodeBlock) {
        const language = className?.replace("language-", "") ?? "";
        return (
          <div className="my-6">
            {language && (
              <div className="font-mono text-[10px] text-muted uppercase tracking-wide mb-2">
                {language}
              </div>
            )}
            <pre className="bg-card-bg border border-border rounded-lg p-4 overflow-x-auto">
              <code className="font-mono text-sm" {...props}>
                {children}
              </code>
            </pre>
          </div>
        );
      }
      return (
        <code
          className="font-mono text-sm bg-card-bg px-1.5 py-0.5 rounded border border-border"
          {...props}
        >
          {children}
        </code>
      );
    },
    pre: ({ children }) => <>{children}</>,
    hr: (props) => <hr className="border-border my-8" {...props} />,
  };

  return (
    <article className={`prose max-w-3xl ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </article>
  );
}
