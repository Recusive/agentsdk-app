'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

import { SectionLabel, CopyIcon } from '@/components/shared';

import { ProvidersStrip } from './ProvidersStrip';

export function InstallSection(): React.JSX.Element {
  const [copied, setCopied] = useState(false);

  const handleCopy = (): void => {
    void navigator.clipboard.writeText('cargo add agents-sdk');
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section className="grid grid-cols-2 gap-16 py-12 border-b border-border">
      {/* Install command */}
      <div>
        <SectionLabel>Add to Cargo.toml</SectionLabel>
        <div className="bg-card-bg rounded-lg py-3.5 px-5 flex justify-between items-center max-w-[380px] border border-border">
          <code className="font-mono text-sm text-foreground">
            <span className="text-muted">$</span> cargo add{' '}
            <span className="text-accent">agents-sdk</span>
          </code>
          <button
            type="button"
            onClick={handleCopy}
            className="bg-transparent border-none p-1 cursor-pointer transition-colors duration-200"
            style={{ color: copied ? 'var(--brand-olive)' : 'var(--muted)' }}
          >
            {copied ? <Check className="h-4 w-4" /> : <CopyIcon />}
          </button>
        </div>
      </div>

      {/* Providers */}
      <ProvidersStrip />
    </section>
  );
}
