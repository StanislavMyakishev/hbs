import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { forwardRef, useEffect, useRef, type ReactNode } from 'react';
import { FormattedMessage } from 'react-intl';

import styles from './GeoGuessrScreen.module.css';
import { GuessMap } from './components/GuessMap';
import { ResultCard } from './components/ResultCard';
import { useGeoGame } from './useGeoGame';

import type { LatLng } from './useGeoGame';

export interface TitleMessage {
  id: string;
  defaultMessage: string;
}

export interface GeoGuessrScreenProps {
  id: string;
  mediaPanel: ReactNode;
  target: LatLng;
  initialCenter: [number, number];
  initialZoom: number;
  idleTitle: TitleMessage;
  guessedTitle: TitleMessage;
  locationLabel?: string;
  onGuessed?: () => void;
}

export const GeoGuessrScreen = forwardRef<HTMLElement, GeoGuessrScreenProps>(
  function GeoGuessrScreen(
    {
      id,
      mediaPanel,
      target,
      initialCenter,
      initialZoom,
      idleTitle,
      guessedTitle,
      locationLabel,
      onGuessed,
    },
    ref,
  ) {
    const reduced = useReducedMotion();
    const reduceMotion = reduced ?? false;
    const [state, dispatch] = useGeoGame(target);
    const prevPhaseRef = useRef<'idle' | 'submitted' | null>(null);

    useEffect(() => {
      if (state.phase === 'submitted' && prevPhaseRef.current !== 'submitted') {
        onGuessed?.();
      }
      prevPhaseRef.current = state.phase;
    }, [state.phase, onGuessed]);

    const guess = state.guess;
    const canSubmit = state.phase === 'idle' && guess !== null;
    const guessed = state.phase === 'submitted';

    return (
      <section id={id} ref={ref} className={styles.track}>
        <div className={styles.sticky}>
          <h2 className={styles.title}>
            <span className={styles.titleInner}>
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={guessed ? 'guessed' : 'ask'}
                  animate={{ filter: 'blur(0px)', opacity: 1, x: 0 }}
                  className={styles.titleMotion}
                  exit={reduceMotion ? { opacity: 0 } : { filter: 'blur(4px)', opacity: 0, x: 40 }}
                  initial={reduceMotion ? false : { filter: 'blur(4px)', opacity: 0, x: -40 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.55,
                    ease: [0.22, 0.61, 0.36, 1],
                  }}
                >
                  {guessed ? (
                    <FormattedMessage
                      defaultMessage={guessedTitle.defaultMessage}
                      id={guessedTitle.id}
                    />
                  ) : (
                    <FormattedMessage defaultMessage={idleTitle.defaultMessage} id={idleTitle.id} />
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          </h2>
          <p className={styles.srOnly}>
            <FormattedMessage defaultMessage="Поставь метку на карте" id="geo.hint" />
          </p>
          <div className={styles.grid}>
            {mediaPanel}
            <div className={styles.panel}>
              <GuessMap
                guess={guess}
                initialCenter={initialCenter}
                initialZoom={initialZoom}
                phase={state.phase}
                reduceMotion={reduceMotion}
                target={target}
                onPick={(latlng) => {
                  dispatch({ type: 'SET_GUESS', guess: latlng });
                }}
              />
              <div className={styles.actions}>
                <button
                  aria-disabled={!canSubmit}
                  className={styles.submitBtn}
                  disabled={!canSubmit}
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'SUBMIT' });
                  }}
                >
                  <FormattedMessage defaultMessage="Вот тут, кажется" id="geo.submit" />
                </button>
              </div>
              {state.phase === 'submitted' ? (
                <ResultCard
                  distanceKm={state.distanceKm}
                  reduceMotion={reduceMotion}
                  score={state.score}
                  target={target}
                  {...(locationLabel !== undefined ? { locationLabel } : {})}
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  },
);
