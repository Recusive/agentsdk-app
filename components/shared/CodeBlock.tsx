interface CodeBlockProps {
  filename: string;
  children: React.ReactNode;
}

export function CodeBlock({ filename, children }: CodeBlockProps): React.JSX.Element {
  return (
    <div className="bg-card-bg border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-background-secondary">
        <span className="font-mono text-xs text-muted">
          {filename}
        </span>
        {/* Traffic light dots */}
        <div className="flex gap-1.5">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: 'var(--accent)' }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: 'var(--brand-clay)' }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: 'var(--brand-olive)' }}
          />
        </div>
      </div>
      {/* Body */}
      <div className="p-5 font-mono text-[13px] leading-[1.7] overflow-x-auto">
        {children}
      </div>
    </div>
  );
}
