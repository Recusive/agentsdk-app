import { cn } from '@/app/_shared/utils';

/**
 * Section spacing variants for consistent vertical rhythm.
 *
 * - default: Standard section padding (py-10 md:py-14)
 * - hero: Larger top padding for the opening section
 * - compact: Tighter padding for dense content
 */
type SectionSpacing = 'default' | 'hero' | 'compact';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  /** Spacing variant - controls vertical padding */
  spacing?: SectionSpacing;
  /** Maximum content width - defaults to 900px */
  maxWidth?: 'default' | 'narrow' | 'none';
}

const spacingClasses: Record<SectionSpacing, string> = {
  default: 'py-10 md:py-14',
  hero: 'pt-10 md:pt-16 pb-10 md:pb-14',
  compact: 'py-6 md:py-10',
};

const maxWidthClasses: Record<NonNullable<SectionProps['maxWidth']>, string> = {
  default: 'max-w-[900px] mx-auto',
  narrow: 'max-w-[700px] mx-auto',
  none: '',
};

export function Section({
  children,
  className,
  spacing = 'default',
  maxWidth = 'default',
}: SectionProps): React.JSX.Element {
  return (
    <section className={cn(spacingClasses[spacing], className)}>
      <div className={maxWidthClasses[maxWidth]}>
        {children}
      </div>
    </section>
  );
}
