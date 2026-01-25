// Keyword - accent color (coral)
export function Kw({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <span style={{ color: 'var(--accent)' }}>{children}</span>;
}

// String - olive color
export function Str({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <span style={{ color: 'var(--brand-olive)' }}>{children}</span>;
}

// Function - heather color
export function Fn({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <span style={{ color: 'var(--brand-heather)' }}>{children}</span>;
}

// Type - accent-secondary color (clay)
export function Typ({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <span style={{ color: 'var(--accent-secondary)' }}>{children}</span>;
}

// Comment - muted color
export function Cmt({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <span style={{ color: 'var(--muted)' }}>{children}</span>;
}
