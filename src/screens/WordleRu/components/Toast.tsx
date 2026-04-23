import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { FormattedMessage } from 'react-intl';

import ui from '../WordleUi.module.css';

import type { ToastKind } from '../useWordleGame';

interface ToastProps {
  kind: ToastKind | null;
  reduceMotion: boolean;
  onDismiss: () => void;
}

function toastMessageId(kind: ToastKind): string {
  switch (kind) {
    case 'invalid': {
      return 'wordle.invalid';
    }
    case 'short': {
      return 'wordle.short';
    }
  }
}

function toastDefault(kind: ToastKind): string {
  switch (kind) {
    case 'invalid': {
      return 'Нет такого слова';
    }
    case 'short': {
      return 'Мало букв';
    }
  }
}

export function Toast({ kind, reduceMotion, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!kind) {
      return;
    }
    const t = window.setTimeout(() => {
      onDismiss();
    }, 1600);
    return () => {
      window.clearTimeout(t);
    };
  }, [kind, onDismiss]);

  if (!kind) {
    return null;
  }

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={ui.toast ?? ''}
      exit={{ opacity: 0, y: 8 }}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      role="status"
      transition={{ duration: reduceMotion ? 0 : 0.22 }}
    >
      <FormattedMessage defaultMessage={toastDefault(kind)} id={toastMessageId(kind)} />
    </motion.div>
  );
}
