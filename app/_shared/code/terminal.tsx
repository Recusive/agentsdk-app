'use client';

import {
  Children,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { motion, type MotionProps, useInView } from 'motion/react';

import { cn } from '@/app/_shared/utils';

// Hoisted static JSX - avoids recreation on each render (rule: rendering-hoist-jsx)
const trafficLights = (
  <div className="flex flex-row gap-x-2">
    <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
    <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
    <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
  </div>
);

interface SequenceContextValue {
  completeItem: (index: number) => void;
  activeIndex: number;
  sequenceStarted: boolean;
}

const SequenceContext = createContext<SequenceContextValue | null>(null);

const useSequence = (): SequenceContextValue | null => useContext(SequenceContext);

const ItemIndexContext = createContext<number | null>(null);
const useItemIndex = (): number | null => useContext(ItemIndexContext);

interface AnimatedSpanProps extends MotionProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  startOnView?: boolean;
}

export function AnimatedSpan({
  children,
  delay = 0,
  className,
  startOnView = false,
  ...props
}: AnimatedSpanProps): React.JSX.Element {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(elementRef as React.RefObject<Element>, {
    amount: 0.3,
    once: true,
  });

  const sequence = useSequence();
  const itemIndex = useItemIndex();
  const [hasStarted, setHasStarted] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  // Extract primitives for narrower effect dependencies (rule: rerender-dependencies)
  const activeIndex = sequence?.activeIndex;
  const sequenceStarted = sequence?.sequenceStarted;

  // Store sequence.completeItem in a ref to avoid stale closures
  const completeItemRef = useRef(sequence?.completeItem);
  completeItemRef.current = sequence?.completeItem;

  useEffect(() => {
    if (activeIndex === undefined || itemIndex === null) return;
    if (!sequenceStarted) return;
    if (hasStarted) return;
    if (activeIndex === itemIndex) {
      setHasStarted(true);
    }
  }, [activeIndex, sequenceStarted, hasStarted, itemIndex]);

  // Auto-scroll: Keep newly animated content visible in the terminal
  // Uses getBoundingClientRect for accurate position calculation relative to viewport
  // Then converts to scroll position by adding current scrollTop
  // The +8 provides a small buffer so content isn't flush with the bottom edge
  useEffect(() => {
    if (hasStarted && elementRef.current) {
      const container = elementRef.current.closest('.overflow-y-auto') as HTMLElement;
      if (container) {
        const containerRect = container.getBoundingClientRect();
        const elementRect = elementRef.current.getBoundingClientRect();
        // Calculate element's bottom position relative to container's scroll area
        const elementBottomRelative = elementRect.bottom - containerRect.top + container.scrollTop;
        // Target scroll puts element at bottom of visible area with 8px padding
        const targetScroll = elementBottomRelative - container.clientHeight + 8;
        // Only scroll down, never up
        if (targetScroll > container.scrollTop) {
          container.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }
      }
    }
  }, [hasStarted]);

  const shouldAnimate = sequence ? hasStarted : startOnView ? isInView : true;

  return (
    <motion.div
      ref={elementRef}
      initial={{ opacity: 0, y: -5 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: -5 }}
      transition={{ duration: 0.3, delay: sequence ? 0 : delay / 1000 }}
      className={cn('terminal-item text-sm font-normal tracking-tight whitespace-pre', className)}
      onAnimationComplete={(definition) => {
        // Only complete when animating TO visible state, not when hiding
        if (typeof definition === 'object' && 'opacity' in definition && definition.opacity === 1) {
          if (hasCompleted) return;
          if (itemIndex === null) return;
          setHasCompleted(true);
          if (completeItemRef.current) {
            completeItemRef.current(itemIndex);
          }
        }
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface TypingAnimationProps extends MotionProps {
  children: string;
  className?: string;
  duration?: number;
  delay?: number;
  as?: React.ElementType;
  startOnView?: boolean;
}

export function TypingAnimation({
  children,
  className,
  duration = 60,
  delay = 0,
  as: Component = 'span',
  startOnView = true,
  ...props
}: TypingAnimationProps): React.JSX.Element {
  if (typeof children !== 'string') {
    throw new Error('TypingAnimation: children must be a string.');
  }

  const MotionComponent = useMemo(
    () =>
      motion.create(Component, {
        forwardMotionProps: true,
      }),
    [Component]
  );

  const [displayedText, setDisplayedText] = useState<string>('');
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(elementRef as React.RefObject<Element>, {
    amount: 0.3,
    once: true,
  });

  const sequence = useSequence();
  const itemIndex = useItemIndex();

  // Extract primitives for narrower effect dependencies (rule: rerender-dependencies)
  const sequenceActiveIndex = sequence?.activeIndex;
  const sequenceStarted = sequence?.sequenceStarted;
  const hasSequence = sequence !== null;

  // Store sequence.completeItem in a ref to avoid effect re-runs
  const completeItemRef = useRef(sequence?.completeItem);
  completeItemRef.current = sequence?.completeItem;

  useEffect(() => {
    if (hasSequence && itemIndex !== null) {
      if (!sequenceStarted) return;
      if (started) return;
      if (sequenceActiveIndex === itemIndex) {
        setStarted(true);
      }
      return;
    }

    if (!startOnView) {
      const startTimeout = setTimeout(() => { setStarted(true); }, delay);
      return () => { clearTimeout(startTimeout); };
    }

    if (!isInView) return;

    const startTimeout = setTimeout(() => { setStarted(true); }, delay);
    return () => { clearTimeout(startTimeout); };
  }, [
    delay,
    startOnView,
    isInView,
    started,
    sequenceActiveIndex,
    sequenceStarted,
    itemIndex,
    hasSequence,
  ]);

  // Auto-scroll: Keep newly animated content visible in the terminal
  // Uses getBoundingClientRect for accurate position calculation relative to viewport
  // Then converts to scroll position by adding current scrollTop
  // The +8 provides a small buffer so content isn't flush with the bottom edge
  useEffect(() => {
    if (started && elementRef.current) {
      const container = elementRef.current.closest('.overflow-y-auto') as HTMLElement;
      if (container) {
        const containerRect = container.getBoundingClientRect();
        const elementRect = elementRef.current.getBoundingClientRect();
        // Calculate element's bottom position relative to container's scroll area
        const elementBottomRelative = elementRect.bottom - containerRect.top + container.scrollTop;
        // Target scroll puts element at bottom of visible area with 8px padding
        const targetScroll = elementBottomRelative - container.clientHeight + 8;
        // Only scroll down, never up
        if (targetScroll > container.scrollTop) {
          container.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }
      }
    }
  }, [started]);

  useEffect(() => {
    if (!started || completed) return;

    let i = 0;
    const typingEffect = setInterval(() => {
      if (i < children.length) {
        setDisplayedText(children.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingEffect);
        setCompleted(true);
        if (completeItemRef.current && itemIndex !== null) {
          completeItemRef.current(itemIndex);
        }
      }
    }, duration);

    return () => {
      clearInterval(typingEffect);
    };
  }, [children, duration, started, completed, itemIndex]);

  return (
    <MotionComponent
      ref={elementRef}
      className={cn('terminal-item text-sm font-normal tracking-tight whitespace-pre', className)}
      {...props}
    >
      {displayedText}
    </MotionComponent>
  );
}

interface TerminalProps {
  children: React.ReactNode;
  className?: string;
  sequence?: boolean;
  startOnView?: boolean;
}

export function Terminal({
  children,
  className,
  sequence = true,
  startOnView = true,
}: TerminalProps): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef as React.RefObject<Element>, {
    amount: 0.3,
    once: true,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const sequenceHasStarted = sequence ? !startOnView || isInView : false;


  const contextValue = useMemo<SequenceContextValue | null>(() => {
    if (!sequence) return null;
    return {
      completeItem: (index: number) => {
        setActiveIndex((current) => (index === current ? current + 1 : current));
      },
      activeIndex,
      sequenceStarted: sequenceHasStarted,
    };
  }, [sequence, activeIndex, sequenceHasStarted]);

  const wrappedChildren = useMemo(() => {
    if (!sequence) return children;
    const array = Children.toArray(children);
    return array.map((child, index) => (
      <ItemIndexContext.Provider key={index} value={index}>
        {child as React.ReactNode}
      </ItemIndexContext.Provider>
    ));
  }, [children, sequence]);

  const content = (
    <div
      ref={containerRef}
      className={cn(
        'z-0 h-[190px] w-full rounded-lg border border-border bg-card-bg flex flex-col',
        className
      )}
    >
      <div className="flex flex-col gap-y-2 border-b border-border p-3 shrink-0">
        {trafficLights}
      </div>
      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-themed p-4">
        <code className="grid gap-y-1 font-mono text-foreground">
          {wrappedChildren}
        </code>
      </div>
    </div>
  );

  if (!sequence) return content;

  return (
    <SequenceContext.Provider value={contextValue}>
      {content}
    </SequenceContext.Provider>
  );
}
