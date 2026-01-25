import { cn } from '@/app/_shared/utils';

interface SectionDividerProps {
  className?: string;
}

export function SectionDivider({ className }: SectionDividerProps): React.JSX.Element {
  return (
    <div className={cn('relative mx-[-10px]', className)}>
      {/* Horizontal line */}
      <div className="h-px bg-border" />

      {/* Top-left corner (above line, at left edge) */}
      <svg
        className="absolute left-0"
        style={{ top: -11 }}
        width="11"
        height="11"
        viewBox="0 0 11 11"
        fill="none"
      >
        <path
          d="M0 10V0H1V4C1 7.31371 3.68629 10 7 10H11V11H0V10Z"
          fill="var(--border-faint)"
        />
      </svg>

      {/* Bottom-left corner (below line, at left edge) */}
      <svg
        className="absolute left-0"
        style={{ top: 1 }}
        width="11"
        height="11"
        viewBox="0 0 11 11"
        fill="none"
      >
        <path
          d="M0 1V11H1V7C1 3.68629 3.68629 1 7 1H11V0H0V1Z"
          fill="var(--border-faint)"
        />
      </svg>

      {/* Top-right corner (above line, at right edge) */}
      <svg
        className="absolute right-0"
        style={{ top: -11 }}
        width="11"
        height="11"
        viewBox="0 0 11 11"
        fill="none"
      >
        <path
          d="M11 10V0H10V4C10 7.31371 7.31371 10 4 10H0V11H11V10Z"
          fill="var(--border-faint)"
        />
      </svg>

      {/* Bottom-right corner (below line, at right edge) */}
      <svg
        className="absolute right-0"
        style={{ top: 1 }}
        width="11"
        height="11"
        viewBox="0 0 11 11"
        fill="none"
      >
        <path
          d="M11 1V11H10V7C10 3.68629 7.31371 1 4 1H0V0H11V1Z"
          fill="var(--border-faint)"
        />
      </svg>
    </div>
  );
}
