'use client';

import * as React from 'react';

import { cn } from '@/app/_shared/utils';

interface InputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

function InputGroup({
  className,
  children,
  ...props
}: InputGroupProps): React.JSX.Element {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        'border-border bg-card-bg',
        'group/input-group relative flex h-9 w-full min-w-0 items-center rounded-lg border overflow-hidden transition-colors outline-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface InputGroupTextProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

function InputGroupText({
  className,
  children,
  ...props
}: InputGroupTextProps): React.JSX.Element {
  return (
    <div
      data-slot="input-group-text"
      className={cn(
        'flex flex-1 items-center px-3 text-sm font-mono text-foreground',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

type InputGroupAddonAlign = 'inline-start' | 'inline-end';

interface InputGroupAddonProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  align?: InputGroupAddonAlign;
}

function InputGroupAddon({
  className,
  children,
  align = 'inline-end',
  ...props
}: InputGroupAddonProps): React.JSX.Element {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        'text-muted-foreground flex h-full items-center justify-center gap-2 text-sm font-medium select-none',
        align === 'inline-end' && 'order-last',
        align === 'inline-start' && 'order-first pl-1.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface InputGroupButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

function InputGroupButton({
  className,
  children,
  ...props
}: InputGroupButtonProps): React.JSX.Element {
  return (
    <button
      data-slot="input-group-button"
      type="button"
      className={cn(
        'flex h-full items-center justify-center rounded-none px-2 transition-colors',
        'bg-background-secondary text-muted hover:bg-border hover:text-foreground',
        'cursor-pointer border-l border-border outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export { InputGroup, InputGroupText, InputGroupAddon, InputGroupButton };
