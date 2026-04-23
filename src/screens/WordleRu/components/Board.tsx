import { AnimatePresence, motion } from 'framer-motion';

import ui from '../WordleUi.module.css';

import { Row } from './Row';

import type { GameState } from '../useWordleGame';

interface BoardProps {
  state: GameState;
  reduceMotion: boolean;
}

export function Board({ state, reduceMotion }: BoardProps) {
  const { rows, shakeNonce, solved } = state;

  return (
    <div className={ui.board}>
      <AnimatePresence initial={false} mode="popLayout">
        {rows.map((row, idx) => {
          const isActive = idx === rows.length - 1 && !row.submitted && !solved;
          const isWinningRow =
            row.submitted && row.statuses?.every((s) => s === 'correct') === true;
          return (
            <motion.div
              key={row.id}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -40, scaleY: 0.6 }}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              layout
              transition={{ duration: reduceMotion ? 0 : 0.38, ease: 'easeOut' }}
            >
              <Row
                isActive={isActive}
                isWinningRow={isWinningRow}
                reduceMotion={reduceMotion}
                row={row}
                shakeNonce={shakeNonce}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
