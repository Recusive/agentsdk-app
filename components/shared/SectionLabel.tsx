interface SectionLabelProps {
  children: React.ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps): React.JSX.Element {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[1px] text-foreground font-medium mb-4">
      {children}
    </p>
  );
}
