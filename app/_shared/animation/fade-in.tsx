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
    case 'up': return 'translateY(20px)';
    case 'down': return 'translateY(-20px)';
    case 'left': return 'translateX(20px)';
    case 'right': return 'translateX(-20px)';
    case 'none':
    default: return 'none';
  }
};

/**
 * Smooth ease-out curve from animation best practices
 * Creates gentle deceleration without bounce
 */
const SMOOTH_EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

export function FadeIn({
  children,
  className = '',
  delay = 0,
  duration = 300,
  direction = 'up',
}: FadeInProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Skip animation entirely for users who prefer reduced motion
      setIsVisible(true);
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

    return () => { observer.disconnect(); };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : getInitialTransform(direction),
        transition: `opacity ${duration}ms ${SMOOTH_EASE_OUT} ${delay}ms, transform ${duration}ms ${SMOOTH_EASE_OUT} ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
