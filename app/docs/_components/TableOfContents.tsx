'use client';

import { useLayoutEffect, useState, useRef, useCallback, useSyncExternalStore } from 'react';
import { List } from 'lucide-react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  /** Selector for the content container to scan for headings */
  contentSelector?: string;
}

/**
 * Extract headings from the DOM - only those with explicit `id` attributes.
 */
function extractHeadings(contentSelector: string): TocItem[] {
  if (typeof document === 'undefined') return [];

  const content = document.querySelector(contentSelector);
  if (!content) return [];

  const elements = content.querySelectorAll('h2[id], h3[id]');
  const items: TocItem[] = [];

  elements.forEach((el) => {
    const id = el.id;
    const textContent = el.textContent;
    const text = textContent ? textContent.trim() : '';

    if (id && text) {
      items.push({
        id,
        text,
        level: el.tagName === 'H2' ? 2 : 3,
      });
    }
  });

  return items;
}

/**
 * Custom hook to read headings from DOM using useSyncExternalStore
 */
function useHeadings(contentSelector: string): TocItem[] {
  // Cache the headings to avoid infinite loops
  const cacheRef = useRef<{ items: TocItem[]; serialized: string }>({
    items: [],
    serialized: '',
  });

  const getSnapshot = useCallback((): TocItem[] => {
    const items = extractHeadings(contentSelector);
    const serialized = JSON.stringify(items);

    // Only return new array if content changed
    if (serialized !== cacheRef.current.serialized) {
      cacheRef.current = { items, serialized };
    }

    return cacheRef.current.items;
  }, [contentSelector]);

  const getServerSnapshot = useCallback((): TocItem[] => {
    return cacheRef.current.items;
  }, []);

  const subscribe = useCallback(
    (callback: () => void): (() => void) => {
      // Re-extract on DOM mutations (for dynamic content)
      const observer = new MutationObserver(callback);
      const content = document.querySelector(contentSelector);
      if (content) {
        observer.observe(content, { childList: true, subtree: true });
      }
      return (): void => {
        observer.disconnect();
      };
    },
    [contentSelector]
  );

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Custom hook for scroll position tracking
 */
function useScrollActiveId(headings: TocItem[]): string {
  const getSnapshot = useCallback((): string => {
    if (headings.length === 0) return '';

    const scrollTop = window.scrollY;
    const headerOffset = 100;

    let activeId = headings[0]?.id ?? '';

    for (const heading of headings) {
      const element = document.getElementById(heading.id);
      if (element) {
        const top = element.getBoundingClientRect().top + scrollTop;
        if (top <= scrollTop + headerOffset) {
          activeId = heading.id;
        } else {
          break;
        }
      }
    }

    return activeId;
  }, [headings]);

  const getServerSnapshot = useCallback((): string => {
    return headings[0]?.id ?? '';
  }, [headings]);

  const subscribe = useCallback((callback: () => void): (() => void) => {
    window.addEventListener('scroll', callback, { passive: true });
    return (): void => {
      window.removeEventListener('scroll', callback);
    };
  }, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Table of Contents component that automatically extracts headings
 * from the page and highlights the active section on scroll.
 */
export function TableOfContents({
  contentSelector = 'article',
}: TableOfContentsProps): React.JSX.Element | null {
  const headings = useHeadings(contentSelector);
  const scrollActiveId = useScrollActiveId(headings);
  const [manualActiveId, setManualActiveId] = useState<string | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0, opacity: 0 });
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const manualTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Use manual override if set, otherwise use scroll-based active
  const activeId = manualActiveId ?? scrollActiveId;

  // Update indicator position based on active item
  const updateIndicatorPosition = useCallback((): void => {
    if (!listRef.current || !activeId) return;

    const activeItem = itemRefs.current.get(activeId);
    if (!activeItem) return;

    const listRect = listRef.current.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();

    setIndicatorStyle({
      top: itemRect.top - listRect.top + 4,
      height: 24,
      opacity: 1,
    });
  }, [activeId]);

  // Update indicator when activeId changes
  useLayoutEffect(() => {
    updateIndicatorPosition();
  }, [activeId, updateIndicatorPosition]);

  const handleClick = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      // Set manual override temporarily
      setManualActiveId(id);

      // Clear any existing timeout
      if (manualTimeoutRef.current) {
        clearTimeout(manualTimeoutRef.current);
      }

      // Clear manual override after scroll completes
      manualTimeoutRef.current = setTimeout(() => {
        setManualActiveId(null);
      }, 1000);
    }
  };

  const setItemRef =
    (id: string) =>
    (el: HTMLLIElement | null): void => {
      if (el) {
        itemRefs.current.set(id, el);
      } else {
        itemRefs.current.delete(id);
      }
    };

  const handleToggleCollapse = (): void => {
    setIsCollapsed(!isCollapsed);
  };

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav
      className="hidden [@media(min-width:1280px)]:block sticky top-14 w-64 mr-4 self-start pt-8 pb-8 shrink-0"
      aria-label="Table of contents"
    >
      <button
        type="button"
        onClick={handleToggleCollapse}
        className="inline-flex items-center justify-center h-8 w-8 rounded-md mb-2 ml-1 p-0
          text-muted hover:text-foreground hover:bg-card-bg
          transition-colors duration-200 active:scale-95"
        aria-label={isCollapsed ? 'Expand table of contents' : 'Collapse table of contents'}
      >
        <List className="h-5 w-5" />
      </button>

      {!isCollapsed && (
        <div className="relative">
          <div
            className="overflow-y-auto scrollbar-themed"
            style={{ maxHeight: 'calc(100vh - 172px)' }}
          >
            <ul ref={listRef} className="relative space-y-0.5 text-sm">
              <div
                className="absolute left-0 w-0.5 bg-accent rounded-full transition-all duration-200 ease-out"
                style={{
                  top: indicatorStyle.top,
                  height: indicatorStyle.height,
                  opacity: indicatorStyle.opacity,
                }}
                aria-hidden="true"
              />

              {headings.map((heading) => (
                <li
                  key={heading.id}
                  ref={setItemRef(heading.id)}
                  className={heading.level === 3 ? 'ml-3' : ''}
                >
                  <button
                    type="button"
                    onClick={() => {
                      handleClick(heading.id);
                    }}
                    className={`
                      block w-full text-left py-1.5 pl-3 pr-2
                      transition-colors duration-200 hover:text-foreground
                      ${activeId === heading.id ? 'text-foreground font-medium' : 'text-muted'}
                    `}
                  >
                    {heading.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
}
