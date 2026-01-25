'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

import { SectionLabel } from '@/app/_shared/layout';
import { CopyIcon } from '@/app/_shared/branding';
import { FadeIn } from '@/app/_shared/animation';
import { InputGroup, InputGroupText, InputGroupAddon, InputGroupButton } from '@/app/_shared/form';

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
    <section className="pb-10 md:pb-14">
      <div className="max-w-[900px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Install command */}
          <FadeIn>
            <SectionLabel>Get Started</SectionLabel>
            <InputGroup className="w-full sm:max-w-[380px]">
              <InputGroupText>
                <span className="text-muted">$</span>&nbsp;cargo add&nbsp;
                <span className="text-accent">agents-sdk</span>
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
          </FadeIn>

          {/* Providers */}
          <FadeIn delay={100}>
            <ProvidersStrip />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
