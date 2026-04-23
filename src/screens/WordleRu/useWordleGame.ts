import { useReducer, type Dispatch } from 'react';

import { MAX_VISIBLE_ROWS, TARGET_LETTERS, WORD_LENGTH } from './constants';
import { evaluateGuess, type GuessCellStatus } from './evaluateGuess';
import { normalizeLetter, normalizeWord, toDisplayLetter } from './normalize';
import { RUSSIAN_WORD_SET } from './russianWords';

export type CellStatus = 'empty' | 'filled' | GuessCellStatus;

export interface RowState {
  id: string;
  letters: string[];
  statuses: CellStatus[] | null;
  submitted: boolean;
}

export type KeyStatus = GuessCellStatus;

export type ToastKind = 'invalid' | 'short';

export interface GameState {
  rows: RowState[];
  keyStatuses: Record<string, KeyStatus>;
  toast: ToastKind | null;
  shakeNonce: number;
  solved: boolean;
}

const STATUS_RANK: Record<KeyStatus, number> = {
  correct: 3,
  present: 2,
  absent: 1,
};

function newRowId(): string {
  return crypto.randomUUID();
}

function createEmptyRow(): RowState {
  return { id: newRowId(), letters: [], statuses: null, submitted: false };
}

function mergeKeyStatuses(
  prev: Record<string, KeyStatus>,
  letters: readonly string[],
  statuses: readonly GuessCellStatus[],
): Record<string, KeyStatus> {
  const next: Record<string, KeyStatus> = { ...prev };
  for (let i = 0; i < letters.length; i++) {
    const s = statuses[i];
    if (s !== 'correct' && s !== 'present' && s !== 'absent') {
      continue;
    }
    const key = normalizeLetter(letters[i]!);
    const cur = next[key];
    if (cur === undefined || STATUS_RANK[s] > STATUS_RANK[cur]) {
      next[key] = s;
    }
  }
  return next;
}

function initialState(): GameState {
  return {
    rows: [createEmptyRow()],
    keyStatuses: {},
    toast: null,
    shakeNonce: 0,
    solved: false,
  };
}

export type GameAction =
  | { type: 'INPUT_LETTER'; char: string }
  | { type: 'BACKSPACE' }
  | { type: 'SUBMIT' }
  | { type: 'DISMISS_TOAST' };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'DISMISS_TOAST': {
      return { ...state, toast: null };
    }
    case 'INPUT_LETTER': {
      if (state.solved) {
        return state;
      }
      const last = state.rows[state.rows.length - 1];
      if (!last || last.submitted || last.letters.length >= WORD_LENGTH) {
        return state;
      }
      const ch = toDisplayLetter(action.char);
      const updated: RowState = { ...last, letters: [...last.letters, ch] };
      return { ...state, rows: [...state.rows.slice(0, -1), updated], toast: null };
    }
    case 'BACKSPACE': {
      if (state.solved) {
        return state;
      }
      const last = state.rows[state.rows.length - 1];
      if (!last || last.submitted || last.letters.length === 0) {
        return state;
      }
      const updated: RowState = {
        ...last,
        letters: last.letters.slice(0, -1),
      };
      return { ...state, rows: [...state.rows.slice(0, -1), updated], toast: null };
    }
    case 'SUBMIT': {
      if (state.solved) {
        return state;
      }
      const last = state.rows[state.rows.length - 1];
      if (!last || last.submitted) {
        return state;
      }
      if (last.letters.length < WORD_LENGTH) {
        return {
          ...state,
          toast: 'short',
          shakeNonce: state.shakeNonce + 1,
        };
      }
      const word = normalizeWord(last.letters);
      if (!RUSSIAN_WORD_SET.has(word)) {
        return {
          ...state,
          toast: 'invalid',
          shakeNonce: state.shakeNonce + 1,
        };
      }
      const result = evaluateGuess(last.letters, TARGET_LETTERS);
      const combinedStatuses: CellStatus[] = result.map((s) => s);
      const updatedRow: RowState = {
        ...last,
        statuses: combinedStatuses,
        submitted: true,
      };
      const keyStatuses = mergeKeyStatuses(state.keyStatuses, last.letters, result);
      const isWin = result.every((s) => s === 'correct');

      if (isWin) {
        return {
          ...state,
          rows: [...state.rows.slice(0, -1), updatedRow],
          keyStatuses,
          solved: true,
          toast: null,
          shakeNonce: state.shakeNonce,
        };
      }

      const head = state.rows.slice(0, -1);
      if (state.rows.length < MAX_VISIBLE_ROWS) {
        return {
          ...state,
          rows: [...head, updatedRow, createEmptyRow()],
          keyStatuses,
          toast: null,
        };
      }

      return {
        ...state,
        rows: [...state.rows.slice(1, -1), updatedRow, createEmptyRow()],
        keyStatuses,
        toast: null,
      };
    }
  }
}

export function useWordleGame(): [GameState, Dispatch<GameAction>] {
  return useReducer(gameReducer, undefined, initialState);
}
