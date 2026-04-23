import ui from '../WordleUi.module.css';

import type { KeyStatus } from '../useWordleGame';
import type { ReactNode } from 'react';

interface KeyProps {
  label: ReactNode;
  wide?: boolean;
  status?: KeyStatus;
  disabled?: boolean;
  onPress: () => void;
}

function statusModifier(status: KeyStatus | undefined): string {
  if (status === 'correct') {
    return ui.keyCorrect ?? '';
  }
  if (status === 'present') {
    return ui.keyPresent ?? '';
  }
  if (status === 'absent') {
    return ui.keyAbsent ?? '';
  }
  return '';
}

export function Key({ label, wide, status, disabled, onPress }: KeyProps) {
  const mod = statusModifier(status);
  const cls = [ui.key ?? '', wide ? (ui.keyWide ?? '') : '', mod].filter(Boolean).join(' ');

  return (
    <button
      className={cls}
      disabled={disabled}
      type="button"
      onPointerDown={(e) => {
        e.preventDefault();
        if (!disabled) {
          onPress();
        }
      }}
    >
      {label}
    </button>
  );
}
