'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

import { SectionLabel, CopyIcon } from '@/components/shared';
import {
  InputGroup,
  InputGroupText,
  InputGroupAddon,
  InputGroupButton,
} from '@/components/ui/input-group';
import { SectionDivider } from '@/components/ui/section-divider';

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
    <section className="py-6 sm:py-[30px]">
      <div className="max-w-[900px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Install command */}
          <div>
            <SectionLabel>Get Started</SectionLabel>
            <InputGroup className="w-full sm:max-w-[380px]">
              <InputGroupText>
                <span className="text-muted">$</span>&nbsp;cargo add&nbsp;<span className="text-accent">agents-sdk</span>
              </InputGroupText>
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  onClick={handleCopy}
                  style={{ color: copied ? 'var(--brand-olive)' : undefined }}
                >
                  {copied ? <Check className="h-4 w-4" /> : <CopyIcon />}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>

          {/* Providers */}
          <ProvidersStrip />
        </div>
      </div>
      {/* Full-width separator with corner decorations */}
      <SectionDivider className="mt-6 sm:mt-[30px]" />
    </section>
  );
}
