import { toDisplayLetter } from './normalize';

/** Target word for this screen (Ё/Е lenient matching via normalization). */
export const TARGET_DISPLAY = 'СТЁПА';

export const TARGET_LETTERS = [...TARGET_DISPLAY].map((ch) => toDisplayLetter(ch));

export const WORD_LENGTH = 5;

export const MAX_VISIBLE_ROWS = 6;

/** ЙЦУКЕН layout — Ё omitted (typed as Е on-screen). */
export const KEYBOARD_ROWS: readonly [string, string, string] = [
  'ЙЦУКЕНГШЩЗХЪ',
  'ФЫВАПРОЛДЖЭ',
  'ЯЧСМИТЬБЮ',
];
