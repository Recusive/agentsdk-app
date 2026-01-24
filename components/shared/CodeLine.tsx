interface CodeLineProps {
  num: number;
  children?: React.ReactNode;
}

export function CodeLine({ num, children }: CodeLineProps): React.JSX.Element {
  return (
    <div className="flex">
      <span className="w-7 text-muted opacity-50 select-none shrink-0">
        {num}
      </span>
      <span>{children}</span>
    </div>
  );
}
