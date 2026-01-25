'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import * as SwitchPrimitive from '@radix-ui/react-switch';

export function ThemeToggle(): React.JSX.Element {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isChecked, setIsChecked] = React.useState(false);

  // Sync local state with theme on mount and theme changes
  // Using useLayoutEffect to avoid flash, with useEffect fallback for SSR
  React.useLayoutEffect(() => {
    setMounted(true);
    setIsChecked(resolvedTheme === 'dark');
  }, [resolvedTheme]);

  const handleCheckedChange = (checked: boolean): void => {
    // Update local state immediately for smooth animation
    setIsChecked(checked);
    // Delay theme change to let the slider animation complete
    setTimeout(() => {
      setTheme(checked ? 'dark' : 'light');
    }, 150);
  };

  if (!mounted) {
    return <div className="relative h-6 w-11 rounded-[4px] bg-muted/20" />;
  }

  return (
    <SwitchPrimitive.Root
      checked={isChecked}
      onCheckedChange={handleCheckedChange}
      aria-label="Toggle dark mode"
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[4px] bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {/* Icons on track */}
      <Sun
        className="absolute left-1 h-3 w-3 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: isChecked ? 0.4 : 0.7,
          color: isChecked ? 'var(--background)' : 'var(--foreground)',
        }}
        aria-hidden="true"
      />
      <Moon
        className="absolute right-1 h-3 w-3 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: isChecked ? 0.7 : 0.4,
          color: isChecked ? 'var(--background)' : 'var(--foreground)',
        }}
        aria-hidden="true"
      />

      {/* Thumb */}
      <SwitchPrimitive.Thumb className="pointer-events-none block h-5 w-5 rounded-[4px] bg-background shadow-sm transition-transform duration-200 ease-out data-[state=unchecked]:translate-x-0.5 data-[state=checked]:translate-x-[22px]" />
    </SwitchPrimitive.Root>
  );
}
