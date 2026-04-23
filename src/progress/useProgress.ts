import { useContext } from 'react';

import { ProgressContext } from './progressContext';

import type { ProgressValue } from './progressContext';

export function useProgress(): ProgressValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within ProgressContext.Provider');
  }
  return ctx;
}
