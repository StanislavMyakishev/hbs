import { motion, useAnimationControls } from 'framer-motion';
import { useEffect } from 'react';

import ui from '../WordleUi.module.css';
import { WORD_LENGTH } from '../constants';

import { Cell } from './Cell';

import type { RowState } from '../useWordleGame';

interface RowProps {
  row: RowState;
  isActive: boolean;
  shakeNonce: number;
  reduceMotion: boolean;
  isWinningRow: boolean;
}

export function Row({ row, isActive, shakeNonce, reduceMotion, isWinningRow }: RowProps) {
  const controls = useAnimationControls();

  useEffect(() => {
    if (shakeNonce === 0 || !isActive || reduceMotion) {
      return;
    }
    void controls.start({
      x: [0, -8, 8, -6, 6, -3, 3, 0],
      transition: { duration: 0.45 },
    });
  }, [shakeNonce, isActive, reduceMotion, controls]);

  const letters = row.letters;
  const statuses = row.statuses;

  return (
    <motion.div animate={controls} className={ui.row} initial={{ x: 0 }}>
      <motion.div
        animate={
          isWinningRow && row.submitted && !reduceMotion ? { scale: [1, 1.07, 1] } : { scale: 1 }
        }
        className={ui.rowCells}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        {Array.from({ length: WORD_LENGTH }, (_, i) => {
          const letter = letters[i] ?? '';
          const status = statuses?.[i];
          const revealed = row.submitted;
          return (
            <Cell
              key={`${row.id}-${String(i)}`}
              columnIndex={i}
              letter={letter}
              reduceMotion={reduceMotion}
              revealed={revealed}
              status={status}
            />
          );
        })}
      </motion.div>
    </motion.div>
  );
}
