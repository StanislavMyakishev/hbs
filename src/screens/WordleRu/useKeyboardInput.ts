import { useEffect, useLayoutEffect, useRef } from 'react';

import { cyrillicLetterFromKeyEvent, isRussianLetterKey } from './normalize';

import type { GameAction } from './useWordleGame';
import type { Dispatch, RefObject } from 'react';

const SCROLL_KEYS = new Set([' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']);

/** Fraction of the scroll container's visible height overlapped by `section` (viewport coords). */
function verticalOverlapRatio(section: HTMLElement, container: HTMLElement): number {
  const cr = container.getBoundingClientRect();
  const sr = section.getBoundingClientRect();
  const overlapTop = Math.max(cr.top, sr.top);
  const overlapBottom = Math.min(cr.bottom, sr.bottom);
  const overlap = Math.max(0, overlapBottom - overlapTop);
  return overlap / Math.max(1, cr.height);
}

function isWordleSurfaceActive(
  sectionRef: RefObject<HTMLElement | null>,
  containerRef: RefObject<HTMLElement | null>,
  minOverlap: number,
): boolean {
  const section = sectionRef.current;
  const container = containerRef.current;
  if (!section || !container) {
    return false;
  }
  return verticalOverlapRatio(section, container) >= minOverlap;
}

interface UseKeyboardInputOptions {
  /** Puzzle still playable (e.g. not solved). */
  enabled: boolean;
  sectionRef: RefObject<HTMLElement | null>;
  containerRef: RefObject<HTMLElement | null>;
  dispatch: Dispatch<GameAction>;
}

/**
 * Global key/paste listeners with capture. Visibility is checked synchronously on
 * each event (overlap of Wordle section vs. scrollport) — no React state / IO /
 * scroll subscription, so we never get stuck with `inView === false` after a
 * missed layout effect when `containerRef` was briefly null.
 */
export function useKeyboardInput({
  enabled,
  sectionRef,
  containerRef,
  dispatch,
}: UseKeyboardInputOptions): void {
  const enabledRef = useRef(enabled);

  useLayoutEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const minOverlap = 0.22;

    const acceptInput = (): boolean =>
      enabledRef.current && isWordleSurfaceActive(sectionRef, containerRef, minOverlap);

    const onKeyDown = (e: KeyboardEvent): void => {
      if (!acceptInput()) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        dispatch({ type: 'SUBMIT' });
        return;
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        dispatch({ type: 'BACKSPACE' });
        return;
      }

      if (SCROLL_KEYS.has(e.key)) {
        e.preventDefault();
        return;
      }

      const letter = cyrillicLetterFromKeyEvent(e);
      if (letter) {
        e.preventDefault();
        dispatch({ type: 'INPUT_LETTER', char: letter });
        return;
      }
    };

    const onPaste = (e: ClipboardEvent): void => {
      if (!acceptInput()) {
        return;
      }
      const text = e.clipboardData?.getData('text') ?? '';
      if (!text) {
        return;
      }
      e.preventDefault();
      for (const ch of text) {
        if (!isRussianLetterKey(ch)) {
          continue;
        }
        dispatch({ type: 'INPUT_LETTER', char: ch });
      }
    };

    window.addEventListener('keydown', onKeyDown, { capture: true });
    window.addEventListener('paste', onPaste, { capture: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown, { capture: true });
      window.removeEventListener('paste', onPaste, { capture: true });
    };
  }, [containerRef, dispatch, sectionRef]);
}
