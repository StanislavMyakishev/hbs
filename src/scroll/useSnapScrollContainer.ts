import { useContext } from 'react';

import { ScrollContainerContext } from './scrollContainerContext';

import type { RefObject } from 'react';

export function useSnapScrollContainer(): RefObject<HTMLElement | null> {
  const ctx = useContext(ScrollContainerContext);
  if (!ctx) {
    throw new Error('useSnapScrollContainer must be used within ScrollContainerContext.Provider');
  }
  return ctx;
}
