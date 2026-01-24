import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionLabel } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import { Badge } from '@/components/ui/badge';
import { changelog } from '../_lib/data';
import type { ChangelogEntry } from '../_lib/types';

function getTagStyles(tag: ChangelogEntry['tag']): { background: string; color: string } {
  switch (tag) {
    case 'latest':
      return {
        background: 'rgba(224, 122, 107, 0.15)',
        color: 'var(--accent)',
      };
    case 'stable':
      return {
        background: 'rgba(139, 155, 122, 0.15)',
        color: 'var(--brand-olive)',
      };
    case 'beta':
      return {
        background: 'rgba(155, 138, 166, 0.15)',
        color: 'var(--brand-heather)',
      };
  }
}

export function ChangelogSection(): React.JSX.Element {
  return (
    <section className="pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <div className="flex justify-between items-end mb-8">
          <SectionLabel>Releases</SectionLabel>
          <Link
            href="#"
            className="font-mono text-[13px] text-muted no-underline flex items-center gap-1.5 transition-colors duration-200 hover:text-foreground"
          >
            View full changelog
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex flex-col gap-4">
        {changelog.map((entry, idx) => {
          const tagStyles = getTagStyles(entry.tag);
          return (
            <div
              key={idx}
              className="grid gap-6 p-6 bg-card-bg border border-border rounded-xl transition-colors duration-200 hover:border-accent/50"
              style={{ gridTemplateColumns: '140px 80px 1fr' }}
            >
              {/* Version & Date */}
              <div>
                <div className="font-mono text-lg font-semibold text-foreground">
                  {entry.version}
                </div>
                <small className="block text-xs text-muted mt-1">
                  {entry.date}
                </small>
              </div>

              {/* Tag */}
              <Badge
                className="h-fit font-mono text-[10px] uppercase tracking-[0.5px] px-2.5 py-1.5 rounded-md border-0"
                style={tagStyles}
              >
                {entry.tag}
              </Badge>

              {/* Title & Changes */}
              <div>
                <h4 className="text-[15px] font-semibold mb-2 text-foreground">
                  {entry.title}
                </h4>
                <ul className="list-none flex flex-col gap-1.5">
                  {entry.changes.map((change, changeIdx) => (
                    <li
                      key={changeIdx}
                      className="text-sm text-muted pl-4 relative"
                    >
                      <span
                        className="absolute left-0"
                        style={{ color: 'var(--accent-secondary)' }}
                      >
                        →
                      </span>
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
        </div>
      </div>
      <SectionDivider className="mt-[30px]" />
    </section>
  );
}
