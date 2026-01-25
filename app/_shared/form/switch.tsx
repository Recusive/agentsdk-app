'use client';

import * as React from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/app/_shared/utils';

const switchVariants = cva(
  'peer inline-flex shrink-0 cursor-pointer items-center border border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-accent data-[state=unchecked]:bg-muted/40 data-[state=unchecked]:border-border',
  {
    variants: {
      size: {
        default: 'h-6 w-11 rounded-[4px]',
        sm: 'h-5 w-9 rounded-[3px]',
        lg: 'h-7 w-14 rounded-[5px]',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

const switchThumbVariants = cva(
  'pointer-events-none block bg-background shadow-sm ring-0 transition-transform data-[state=unchecked]:translate-x-[2px]',
  {
    variants: {
      size: {
        default: 'h-5 w-5 rounded-[4px] data-[state=checked]:translate-x-[22px]',
        sm: 'h-4 w-4 rounded-[3px] data-[state=checked]:translate-x-[18px]',
        lg: 'h-6 w-6 rounded-[5px] data-[state=checked]:translate-x-[30px]',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

type SwitchProps = React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> &
  VariantProps<typeof switchVariants>;

const Switch = React.forwardRef<React.ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  ({ className, size, ...props }, ref) => (
    <SwitchPrimitive.Root className={cn(switchVariants({ size, className }))} {...props} ref={ref}>
      <SwitchPrimitive.Thumb className={cn(switchThumbVariants({ size }))} />
    </SwitchPrimitive.Root>
  )
);
Switch.displayName = SwitchPrimitive.Root.displayName;

export { Switch };
