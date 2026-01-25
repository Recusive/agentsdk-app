'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Zap,
  GitBranch,
  Wrench,
  Activity,
  RefreshCw,
  Shield,
  type LucideIcon,
} from 'lucide-react';
import { SectionLabel } from '@/app/_shared/layout';
import { FadeIn } from '@/app/_shared/animation';
import { features } from '../../_lib/data';

const iconMap: Record<string, LucideIcon> = {
  'zap': Zap,
  'git-branch': GitBranch,
  'wrench': Wrench,
  'activity': Activity,
  'refresh-cw': RefreshCw,
  'shield': Shield,
};

/**
 * Smooth ease-out curve for gentle deceleration
 * Reference: Animation best practices guide
 */
const SMOOTH_EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

/** Check if user prefers reduced motion (SSR-safe) */
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function FeaturesSection(): React.JSX.Element {
  const gridRef = useRef<HTMLDivElement>(null);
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

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-[900px] mx-auto">
        <FadeIn>
          <SectionLabel>Why agents-sdk</SectionLabel>
        </FadeIn>
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px mt-6 sm:mt-8 rounded-xl overflow-hidden border border-border"
          style={{ background: 'var(--border)' }}
        >
          {features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon];
            // Stagger: 50ms between each item for smooth cascade
            const delay = idx * 50;

            return (
              <div
                key={idx}
                className="bg-background p-5 sm:p-6 lg:p-8 transition-colors duration-200 hover:bg-card-bg"
              >
                <div
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'none' : 'translateY(20px)',
                    transition: `opacity 300ms ${SMOOTH_EASE_OUT} ${String(delay)}ms, transform 300ms ${SMOOTH_EASE_OUT} ${String(delay)}ms`,
                  }}
                >
                  <div className="mb-3 sm:mb-4 text-accent">
                    {IconComponent && <IconComponent className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />}
                  </div>
                  <h3 className="font-mono text-sm font-medium mb-2 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
