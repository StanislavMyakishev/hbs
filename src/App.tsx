import { useCallback, useMemo, useRef, useState } from 'react';

import styles from './App.module.css';
import { ProgressContext } from './progress/progressContext';
import { screens } from './screens/registry';
import { ScrollContainerContext } from './scroll/scrollContainerContext';

export default function App() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [wordleSolved, setWordleSolved] = useState(false);
  const [geo1Guessed, setGeo1Guessed] = useState(false);
  const [geo2Guessed, setGeo2Guessed] = useState(false);
  const [geo3Guessed, setGeo3Guessed] = useState(false);

  const markWordleSolved = useCallback(() => {
    setWordleSolved(true);
  }, []);

  const markGeo1Guessed = useCallback(() => {
    setGeo1Guessed(true);
  }, []);

  const markGeo2Guessed = useCallback(() => {
    setGeo2Guessed(true);
  }, []);

  const markGeo3Guessed = useCallback(() => {
    setGeo3Guessed(true);
  }, []);

  const progressValue = useMemo(
    () => ({
      wordleSolved,
      markWordleSolved,
      geo1Guessed,
      markGeo1Guessed,
      geo2Guessed,
      markGeo2Guessed,
      geo3Guessed,
      markGeo3Guessed,
    }),
    [
      wordleSolved,
      markWordleSolved,
      geo1Guessed,
      markGeo1Guessed,
      geo2Guessed,
      markGeo2Guessed,
      geo3Guessed,
      markGeo3Guessed,
    ],
  );

  const visibleScreens = useMemo(
    () =>
      screens.filter(
        (s) =>
          (!s.requiresWordle || wordleSolved) &&
          (!s.requiresGeo1 || geo1Guessed) &&
          (!s.requiresGeo2 || geo2Guessed) &&
          (!s.requiresGeo3 || geo3Guessed),
      ),
    [wordleSolved, geo1Guessed, geo2Guessed, geo3Guessed],
  );

  return (
    <ScrollContainerContext.Provider value={containerRef}>
      <ProgressContext.Provider value={progressValue}>
        <main ref={containerRef} className={styles.snap}>
          {visibleScreens.map(({ id, Component }) => (
            <Component key={id} id={id} />
          ))}
        </main>
      </ProgressContext.Provider>
    </ScrollContainerContext.Provider>
  );
}
