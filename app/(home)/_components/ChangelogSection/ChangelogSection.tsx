'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '@/app/_shared/layout';
import { FadeIn } from '@/app/_shared/animation';
import { changelog } from '../../_lib/data';
import type { ChangelogEntry } from '../../_lib/types';

interface TagConfig {
  bg: string;
  color: string;
  border: string;
}

function getTagConfig(tag: ChangelogEntry['tag']): TagConfig {
  switch (tag) {
    case 'latest':
      return {
        bg: 'rgba(224, 122, 107, 0.12)',
        color: 'var(--accent)',
        border: 'var(--accent)',
      };
    case 'stable':
      return {
        bg: 'rgba(139, 155, 122, 0.12)',
        color: 'var(--brand-olive)',
        border: 'var(--brand-olive)',
      };
    case 'beta':
      return {
        bg: 'rgba(155, 138, 166, 0.12)',
        color: 'var(--brand-heather)',
        border: 'var(--brand-heather)',
      };
  }
}

function ReleaseCard({
  entry,
  isFirst,
}: {
  entry: ChangelogEntry;
  isFirst: boolean;
}): React.JSX.Element {
  const tagConfig = getTagConfig(entry.tag);

  return (
    <div className="relative flex gap-4 sm:gap-6">
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <div
          className={`w-3 h-3 rounded-full shrink-0 z-10 mt-2 ${
            isFirst
              ? 'bg-accent'
              : 'bg-brand-brown dark:bg-brand-oat border-2 border-card-bg'
          }`}
        />
        <div
          className="w-0.5 flex-1 mt-2"
          style={{
            backgroundImage: 'linear-gradient(var(--border) 6px, transparent 6px)',
            backgroundSize: '2px 18px',
            backgroundRepeat: 'repeat-y',
          }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 mb-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-[15px] sm:text-[17px] font-semibold text-foreground">
              {entry.version}
            </span>
            <span
              className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.5px] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded"
              style={{
                background: tagConfig.bg,
                color: tagConfig.color,
                border: `1px solid ${tagConfig.border}`,
              }}
            >
              {entry.tag}
            </span>
          </div>
          <span className="font-mono text-[10px] sm:text-[11px] text-muted sm:mt-1">
            {entry.date}
          </span>
        </div>

        {/* Title */}
        <h4 className="text-[13px] sm:text-[14px] font-medium text-foreground mb-3">
          {entry.title}
        </h4>

        {/* Changes */}
        <ul className="space-y-2">
          {entry.changes.map((change, idx) => (
            <li key={idx} className="flex items-start gap-2 sm:gap-2.5 text-[12px] sm:text-[13px] text-muted">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: 'var(--accent-secondary)' }}
              />
              {change}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ChangelogSection(): React.JSX.Element {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6 sm:mb-8">
            <SectionLabel>Releases</SectionLabel>
            <Link
              href="#"
              className="font-mono text-[11px] sm:text-[12px] text-muted no-underline flex items-center gap-1.5 transition-colors duration-200 hover:text-accent"
            >
              View full changelog
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>

        {/* Timeline */}
        <FadeIn delay={100}>
          <div className="bg-card-bg border border-border rounded-xl p-4 pl-5 sm:p-6 sm:pl-8">
            {changelog.map((entry, idx) => (
              <ReleaseCard
                key={idx}
                entry={entry}
                isFirst={idx === 0}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
