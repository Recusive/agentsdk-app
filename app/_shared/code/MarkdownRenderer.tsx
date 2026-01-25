'use client';

import dynamic from 'next/dynamic';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import type { Components } from 'react-markdown';
import type { CSSProperties } from 'react';

// Dynamic import for SyntaxHighlighter - loads only when code blocks are rendered
// Rule: bundle-dynamic-imports - ~300KB loaded on demand instead of in main bundle
const SyntaxHighlighter = dynamic(
  () => import('react-syntax-highlighter/dist/esm/prism').then((mod) => mod.default),
  {
    ssr: false,
    loading: () => <div className="animate-pulse h-20 bg-muted/20 rounded-lg" />,
  }
);

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

// Custom syntax theme that matches the site's design
// Hoisted at module level - never recreated (rule: rendering-hoist-jsx)
const syntaxTheme: Record<string, CSSProperties> = {
  'code[class*="language-"]': {
    color: '#a6acb9',
    background: 'none',
    fontFamily:
      'var(--font-geist-mono), ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
    fontSize: '0.875rem',
    textAlign: 'left',
    whiteSpace: 'pre',
    wordSpacing: 'normal',
    wordBreak: 'normal',
    wordWrap: 'normal',
    lineHeight: '1.6',
  },
  'pre[class*="language-"]': {
    color: '#a6acb9',
    background: 'none',
    fontFamily:
      'var(--font-geist-mono), ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
    fontSize: '0.875rem',
    textAlign: 'left',
    whiteSpace: 'pre',
    wordSpacing: 'normal',
    wordBreak: 'normal',
    wordWrap: 'normal',
    lineHeight: '1.6',
    margin: 0,
    padding: 0,
    overflow: 'auto',
  },
  comment: { color: '#6b7280' },
  prolog: { color: '#6b7280' },
  doctype: { color: '#6b7280' },
  cdata: { color: '#6b7280' },
  punctuation: { color: '#a6acb9' },
  property: { color: '#e07a6b' },
  tag: { color: '#e07a6b' },
  boolean: { color: '#d19a66' },
  number: { color: '#d19a66' },
  constant: { color: '#d19a66' },
  symbol: { color: '#d19a66' },
  deleted: { color: '#e07a6b' },
  selector: { color: '#98c379' },
  'attr-name': { color: '#d19a66' },
  string: { color: '#98c379' },
  char: { color: '#98c379' },
  builtin: { color: '#56b6c2' },
  inserted: { color: '#98c379' },
  operator: { color: '#c678dd' },
  entity: { color: '#56b6c2', cursor: 'help' },
  url: { color: '#56b6c2' },
  variable: { color: '#e07a6b' },
  atrule: { color: '#c678dd' },
  'attr-value': { color: '#98c379' },
  function: { color: '#61afef' },
  'class-name': { color: '#e5c07b' },
  keyword: { color: '#c678dd' },
  regex: { color: '#56b6c2' },
  important: { color: '#c678dd', fontWeight: 'bold' },
};

// Hoisted markdown components - avoids recreation on every render
// Rule: rendering-hoist-jsx - static JSX should be defined outside components
const markdownComponents: Components = {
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
    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 mt-6" {...props}>
      {children}
    </h3>
  ),
  p: ({ children, ...props }) => (
    <p className="text-muted leading-relaxed mb-4" {...props}>
      {children}
    </p>
  ),
  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith('http');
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
        href={href ?? '#'}
        className="text-accent underline underline-offset-4 hover:text-accent/80 transition-colors"
        {...props}
      >
        {children}
      </Link>
    );
  },
  ul: ({ children, ...props }) => (
    <ul className="list-disc list-inside space-y-2 mb-4 text-muted" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-muted" {...props}>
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
    <blockquote className="border-l-4 border-accent pl-4 italic text-muted my-4" {...props}>
      {children}
    </blockquote>
  ),
  code: ({ className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className ?? '');
    const language = match?.[1] ?? '';
    // Extract text content from children - handles both string and ReactNode
    const childrenText =
      typeof children === 'string' ? children : Array.isArray(children) ? children.join('') : '';
    const codeString = childrenText.replace(/\n$/, '');

    // Check if this is a code block (has language class from markdown)
    if (match) {
      return (
        <div className="my-6">
          {language && (
            <div className="font-mono text-[10px] text-muted uppercase tracking-wide mb-2">
              {language}
            </div>
          )}
          <div className="bg-card-bg border border-border rounded-lg p-4 overflow-x-auto">
            <SyntaxHighlighter
              style={syntaxTheme}
              language={language}
              PreTag="div"
              customStyle={{
                margin: 0,
                padding: 0,
                background: 'transparent',
              }}
            >
              {codeString}
            </SyntaxHighlighter>
          </div>
        </div>
      );
    }

    // Inline code
    return (
      <code
        className="font-mono text-sm bg-card-bg px-1.5 py-0.5 rounded border border-border text-accent"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => <>{children}</>,
  hr: (props) => <hr className="border-border my-8" {...props} />,
};

export function MarkdownRenderer({
  content,
  className = '',
}: MarkdownRendererProps): React.JSX.Element {
  return (
    <article className={`prose max-w-3xl ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {content}
      </ReactMarkdown>
    </article>
  );
}
