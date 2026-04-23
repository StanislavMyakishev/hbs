import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef } from 'react';
import { FormattedMessage } from 'react-intl';

import { useProgress } from '../../progress/useProgress';
import { useSnapScrollContainer } from '../../scroll/useSnapScrollContainer';

import styles from './WordleRu.module.css';
import { Board } from './components/Board';
import { Keyboard } from './components/Keyboard';
import { Toast } from './components/Toast';
import { useKeyboardInput } from './useKeyboardInput';
import { useWordleGame } from './useWordleGame';

import type { ScreenProps } from '../types';

export default function WordleRu({ id }: ScreenProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const containerRef = useSnapScrollContainer();
  const reduced = useReducedMotion();
  const reduceMotion = reduced ?? false;
  const [state, dispatch] = useWordleGame();
  const { markWordleSolved } = useProgress();

  useEffect(() => {
    if (state.solved) {
      markWordleSolved();
    }
  }, [markWordleSolved, state.solved]);

  useKeyboardInput({
    enabled: !state.solved,
    sectionRef: trackRef,
    containerRef,
    dispatch,
  });

  const dismissToast = useCallback(() => {
    dispatch({ type: 'DISMISS_TOAST' });
  }, [dispatch]);

  return (
    <section id={id} ref={trackRef} className={styles.track}>
      <div className={styles.sticky}>
        <h2 className={styles.title}>
          <span className={styles.titleInner}>
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={state.solved ? 'solved' : 'ask'}
                animate={{ filter: 'blur(0px)', opacity: 1, x: 0 }}
                className={styles.titleMotion}
                exit={reduceMotion ? { opacity: 0 } : { filter: 'blur(4px)', opacity: 0, x: 40 }}
                initial={reduceMotion ? false : { filter: 'blur(4px)', opacity: 0, x: -40 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
              >
                {state.solved ? (
                  <FormattedMessage defaultMessage="Молодец, Стёпа" id="wordle.titleSolved" />
                ) : (
                  <FormattedMessage defaultMessage="Угадай слово" id="wordle.title" />
                )}
              </motion.span>
            </AnimatePresence>
          </span>
        </h2>
        <div className={styles.stack}>
          <Board reduceMotion={reduceMotion} state={state} />
          <Keyboard
            solved={state.solved}
            state={state}
            onBackspace={() => {
              dispatch({ type: 'BACKSPACE' });
            }}
            onLetter={(ch) => {
              dispatch({ type: 'INPUT_LETTER', char: ch });
            }}
            onSubmit={() => {
              dispatch({ type: 'SUBMIT' });
            }}
          />
        </div>
        <Toast kind={state.toast} reduceMotion={reduceMotion} onDismiss={dismissToast} />
      </div>
    </section>
  );
}
