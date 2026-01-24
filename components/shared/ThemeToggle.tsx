'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState, useRef } from 'react';
import { Sun, Moon } from 'lucide-react';
import * as SwitchPrimitive from '@radix-ui/react-switch';

export function ThemeToggle(): React.JSX.Element {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const isFirstRender = useRef(true);

  // Sync with theme on mount
  useEffect(() => {
    setMounted(true);
    setIsChecked(theme === 'dark');
    isFirstRender.current = false;
  }, [theme]);

  const handleCheckedChange = (checked: boolean): void => {
    setIsChecked(checked);
    // Small delay to let animation play before theme changes
    setTimeout(() => {
      setTheme(checked ? 'dark' : 'light');
    }, 50);
  };

  if (!mounted) {
    return (
      <div className="relative h-6 w-11 rounded-[4px] bg-muted/20" />
    );
  }

  return (
    <SwitchPrimitive.Root
      checked={isChecked}
      onCheckedChange={handleCheckedChange}
      aria-label="Toggle dark mode"
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=checked]:bg-accent data-[state=unchecked]:bg-muted/40"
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
      <SwitchPrimitive.Thumb
        className="pointer-events-none block h-5 w-5 rounded-[4px] bg-background shadow-sm transition-transform duration-200 ease-out data-[state=unchecked]:translate-x-0.5 data-[state=checked]:translate-x-[22px]"
      />
    </SwitchPrimitive.Root>
  );
}
