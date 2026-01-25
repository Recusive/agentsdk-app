'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  filename: string;
  children: React.ReactNode;
  code?: string;
}

export function CodeBlock({ filename, children, code }: CodeBlockProps): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  const handleCopy = (): void => {
    if (!code) return;

    navigator.clipboard.writeText(code).then(
      () => {
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
        }, 2000);
      },
      () => {
        // Clipboard API failed, ignore
      }
    );
  };

  return (
    <div className="bg-card-bg border border-border rounded-lg overflow-hidden flex flex-col">
      {/* Header - Terminal style */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border shrink-0">
        <div className="flex items-center gap-3">
          {/* Traffic light dots (macOS style - left side) */}
          <div className="flex gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          {/* Filename */}
          <span className="font-mono text-xs text-muted">
            {filename}
          </span>
        </div>

        {/* Copy button */}
        {code && (
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-background transition-colors duration-150"
            aria-label={copied ? 'Copied' : 'Copy code'}
          >
            {copied ? (
              <Check className="w-4 h-4 text-brand-olive" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
      {/* Body */}
      <div className="flex-1 overflow-y-auto overflow-x-auto scrollbar-themed p-4">
        <code className="grid gap-y-0.5 font-mono text-[13px] leading-[1.7] text-foreground">
          {children}
        </code>
      </div>
    </div>
  );
}
