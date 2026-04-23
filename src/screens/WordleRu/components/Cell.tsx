import { motion } from 'framer-motion';

import ui from '../WordleUi.module.css';

import type { CellStatus } from '../useWordleGame';

interface CellProps {
  letter: string;
  status: CellStatus | undefined;
  revealed: boolean;
  columnIndex: number;
  reduceMotion: boolean;
}

function cellClassName(letter: string, status: CellStatus | undefined, revealed: boolean): string {
  const filled = letter.length > 0;
  const parts: string[] = [ui.cell ?? ''];
  if (!revealed) {
    if (filled) {
      parts.push(ui.cellFilled ?? '');
    }
  } else if (status === 'correct') {
    parts.push(ui.cellCorrect ?? '');
  } else if (status === 'present') {
    parts.push(ui.cellPresent ?? '');
  } else if (status === 'absent') {
    parts.push(ui.cellAbsent ?? '');
  }
  return parts.filter(Boolean).join(' ');
}

export function Cell({ letter, status, revealed, columnIndex, reduceMotion }: CellProps) {
  const showFlip = revealed && status && status !== 'empty' && status !== 'filled' && !reduceMotion;

  return (
    <motion.div
      className={cellClassName(letter, status, revealed)}
      initial={false}
      animate={showFlip ? { rotateX: [0, 90, 0] } : { rotateX: 0 }}
      transition={{
        duration: 0.55,
        delay: columnIndex * 0.12,
        ease: 'easeInOut',
      }}
    >
      {letter}
    </motion.div>
  );
}
