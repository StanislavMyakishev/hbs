import { useLayoutEffect, useState } from 'react';

import type { RefObject } from 'react';

export function useSectionInView(
  sectionRef: RefObject<HTMLElement | null>,
  containerRef: RefObject<HTMLElement | null>,
  threshold = 0.6,
): boolean {
  const [inView, setInView] = useState(false);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    const root = containerRef.current;

    if (!el || !root) {
      return;
    }

    const meetsThreshold = (entry: IntersectionObserverEntry | undefined): boolean =>
      Boolean(entry?.isIntersecting && entry.intersectionRatio >= threshold);

    const io = new IntersectionObserver(
      (entries) => {
        setInView(meetsThreshold(entries[0]));
      },
      { root, threshold: [0, threshold, 1] },
    );

    io.observe(el);
    const initial = io.takeRecords();
    if (initial.length > 0) {
      setInView(meetsThreshold(initial[0]));
    }

    return () => {
      io.disconnect();
    };
  }, [sectionRef, containerRef, threshold]);

  return inView;
}
