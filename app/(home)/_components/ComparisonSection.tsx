import { SectionLabel } from '@/components/shared';
import { SectionDivider } from '@/components/ui/section-divider';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { comparisonData } from '../_lib/data';
import type { ComparisonValue } from '../_lib/types';

function ComparisonIndicator({ data }: { data: ComparisonValue }): React.JSX.Element {
  if (typeof data === 'string') {
    return <span>{data}</span>;
  }

  const icons = {
    check: { symbol: '✓', color: 'var(--brand-olive)' },
    cross: { symbol: '✗', color: 'var(--muted)' },
    partial: { symbol: '◐', color: 'var(--brand-clay)' },
  };

  const { symbol, color } = icons[data.type];

  return (
    <span>
      <span style={{ color }}>{symbol}</span>
      {data.label && <span className="ml-1.5">{data.label}</span>}
    </span>
  );
}

const headers = ['Feature', 'agents-sdk', 'LangChain (Python)', 'LlamaIndex', 'Rig (Rust)'];

export function ComparisonSection(): React.JSX.Element {
  return (
    <section className="pb-[30px]">
      <div className="max-w-[900px] mx-auto">
        <SectionLabel>How we compare</SectionLabel>
        <div className="mt-8 overflow-x-auto">
          <Table className="w-full text-sm">
          <TableHeader>
            <TableRow>
              {headers.map((header, idx) => (
                <TableHead
                  key={header}
                  className="text-left px-5 py-4 font-mono text-xs font-medium uppercase tracking-[0.5px] border-b border-border"
                  style={{
                    color: idx === 1 ? 'var(--accent)' : 'var(--muted)',
                    background: idx === 1 ? 'rgba(224, 122, 107, 0.08)' : 'var(--card-bg)',
                    borderRadius: idx === 0 ? '8px 0 0 0' : idx === 4 ? '0 8px 0 0' : '0',
                  }}
                >
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {comparisonData.map((row, rowIdx) => (
              <TableRow key={rowIdx}>
                <TableCell className="px-5 py-4 border-b border-border font-medium text-foreground">
                  {row.feature}
                </TableCell>
                <TableCell
                  className="px-5 py-4 border-b border-border text-foreground-secondary"
                  style={{ background: 'rgba(224, 122, 107, 0.04)' }}
                >
                  <ComparisonIndicator data={row.agentsSdk} />
                </TableCell>
                <TableCell className="px-5 py-4 border-b border-border text-foreground-secondary">
                  <ComparisonIndicator data={row.langchain} />
                </TableCell>
                <TableCell className="px-5 py-4 border-b border-border text-foreground-secondary">
                  <ComparisonIndicator data={row.llamaindex} />
                </TableCell>
                <TableCell className="px-5 py-4 border-b border-border text-foreground-secondary">
                  <ComparisonIndicator data={row.rig} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          </Table>
        </div>
      </div>
      <SectionDivider className="mt-[30px]" />
    </section>
  );
}
