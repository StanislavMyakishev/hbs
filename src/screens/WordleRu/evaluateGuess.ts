import { normalizeLetter } from './normalize';

export type GuessCellStatus = 'correct' | 'present' | 'absent';

/**
 * Wordle scoring with duplicate letters handled (two-pass).
 * `guess` and `target` should be same length; compared after per-letter normalization.
 */
export function evaluateGuess(
  guess: readonly string[],
  target: readonly string[],
): GuessCellStatus[] {
  const n = guess.length;
  const g = guess.map((c) => normalizeLetter(c));
  const t = target.map((c) => normalizeLetter(c));
  const result: GuessCellStatus[] = Array.from({ length: n }, () => 'absent');
  const remaining: Record<string, number> = {};

  for (let i = 0; i < n; i++) {
    if (g[i] === t[i]) {
      result[i] = 'correct';
    } else {
      remaining[t[i]!] = (remaining[t[i]!] ?? 0) + 1;
    }
  }

  for (let i = 0; i < n; i++) {
    if (result[i] === 'correct') {
      continue;
    }
    const letter = g[i]!;
    const count = remaining[letter] ?? 0;
    if (count > 0) {
      result[i] = 'present';
      remaining[letter] = count - 1;
    }
  }

  return result;
}
