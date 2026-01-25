'use client';

import { useEffect, useRef, useState } from 'react';

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  /** Delay before animation starts in ms (default: 0) */
  delay?: number;
  /** Animation duration in ms (default: 300, max recommended: 300) */
  duration?: number;
  /** Direction element animates from (default: 'up') */
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

/**
 * Maps direction to initial transform (20px offset)
 */
const getInitialTransform = (direction: FadeInProps['direction']): string => {
  switch (direction) {
    case 'up':
      return 'translateY(20px)';
    case 'down':
      return 'translateY(-20px)';
    case 'left':
      return 'translateX(20px)';
    case 'right':
      return 'translateX(-20px)';
    case 'none':
    default:
      return 'none';
  }
};

/**
 * Smooth ease-out curve from animation best practices
 * Creates gentle deceleration without bounce
 */
const SMOOTH_EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

/** Check if user prefers reduced motion (SSR-safe) */
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  duration = 300,
  direction = 'up',
}: FadeInProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  // Initialize with reduced motion preference to avoid flash
  const [isVisible, setIsVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    // If reduced motion is preferred, already visible from initial state
    if (prefersReducedMotion()) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : getInitialTransform(direction),
        transition: `opacity ${String(duration)}ms ${SMOOTH_EASE_OUT} ${String(delay)}ms, transform ${String(duration)}ms ${SMOOTH_EASE_OUT} ${String(delay)}ms`,
      }}
    >
      {children}
    </div>
  );
}
