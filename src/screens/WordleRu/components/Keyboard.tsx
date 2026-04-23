import { useIntl } from 'react-intl';

import ui from '../WordleUi.module.css';
import { KEYBOARD_ROWS } from '../constants';
import { normalizeLetter } from '../normalize';

import { Key } from './Key';

import type { GameState, KeyStatus } from '../useWordleGame';

interface KeyboardProps {
  state: GameState;
  solved: boolean;
  onLetter: (ch: string) => void;
  onBackspace: () => void;
  onSubmit: () => void;
}

export function Keyboard({ state, solved, onLetter, onBackspace, onSubmit }: KeyboardProps) {
  const intl = useIntl();
  const { keyStatuses } = state;
  const disabled = solved;

  const statusForLabel = (label: string): KeyStatus | undefined => {
    return keyStatuses[normalizeLetter(label)];
  };

  const enterLabel = intl.formatMessage({ defaultMessage: 'Ввод', id: 'wordle.enter' });
  const deleteLabel = intl.formatMessage({ defaultMessage: '⌫', id: 'wordle.delete' });

  return (
    <div className={ui.keyboard}>
      <div className={ui.keyboardRow}>
        {KEYBOARD_ROWS[0].split('').map((ch) => {
          const st = statusForLabel(ch);
          return (
            <Key
              key={ch}
              disabled={disabled}
              label={ch}
              {...(st !== undefined ? { status: st } : {})}
              onPress={() => {
                onLetter(ch);
              }}
            />
          );
        })}
      </div>
      <div className={ui.keyboardRow}>
        {KEYBOARD_ROWS[1].split('').map((ch) => {
          const st = statusForLabel(ch);
          return (
            <Key
              key={ch}
              disabled={disabled}
              label={ch}
              {...(st !== undefined ? { status: st } : {})}
              onPress={() => {
                onLetter(ch);
              }}
            />
          );
        })}
      </div>
      <div className={ui.keyboardRow}>
        <Key
          disabled={disabled}
          label={enterLabel}
          wide
          onPress={() => {
            onSubmit();
          }}
        />
        {KEYBOARD_ROWS[2].split('').map((ch) => {
          const st = statusForLabel(ch);
          return (
            <Key
              key={ch}
              disabled={disabled}
              label={ch}
              {...(st !== undefined ? { status: st } : {})}
              onPress={() => {
                onLetter(ch);
              }}
            />
          );
        })}
        <Key
          disabled={disabled}
          label={deleteLabel}
          wide
          onPress={() => {
            onBackspace();
          }}
        />
      </div>
    </div>
  );
}
