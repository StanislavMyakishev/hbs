const CYRILLIC_LETTER = /^[А-ЯЁа-яё]$/u;

/**
 * US QWERTY `KeyboardEvent.code` → lowercase Cyrillic (ЙЦУКЕН positions).
 * Lets physical Latin keyboards type Russian letters without switching OS layout.
 */
const PHYSICAL_CODE_TO_CYRILLIC: Readonly<Record<string, string>> = {
  Backquote: 'ё',
  KeyQ: 'й',
  KeyW: 'ц',
  KeyE: 'у',
  KeyR: 'к',
  KeyT: 'е',
  KeyY: 'н',
  KeyU: 'г',
  KeyI: 'ш',
  KeyO: 'щ',
  KeyP: 'з',
  BracketLeft: 'х',
  BracketRight: 'ъ',
  KeyA: 'ф',
  KeyS: 'ы',
  KeyD: 'в',
  KeyF: 'а',
  KeyG: 'п',
  KeyH: 'р',
  KeyJ: 'о',
  KeyK: 'л',
  KeyL: 'д',
  Semicolon: 'ж',
  Quote: 'э',
  KeyZ: 'я',
  KeyX: 'ч',
  KeyC: 'с',
  KeyV: 'м',
  KeyB: 'и',
  KeyN: 'т',
  KeyM: 'ь',
  Comma: 'б',
  Period: 'ю',
};

export function normalizeLetter(char: string): string {
  const u = char.toUpperCase();
  return u === 'Ё' ? 'Е' : u;
}

/** Uppercase display letter (preserves Ё). */
export function toDisplayLetter(char: string): string {
  return char.toUpperCase();
}

export function normalizeWord(letters: readonly string[]): string {
  return letters.map((c) => normalizeLetter(c)).join('');
}

export function isRussianLetterKey(key: string): boolean {
  return key.length === 1 && CYRILLIC_LETTER.test(key);
}

/** Resolve a typed key to a single Cyrillic letter, or null. */
export function cyrillicLetterFromKeyEvent(e: Pick<KeyboardEvent, 'key' | 'code'>): string | null {
  if (e.key.length === 1 && CYRILLIC_LETTER.test(e.key)) {
    return e.key;
  }
  const mapped = PHYSICAL_CODE_TO_CYRILLIC[e.code];
  return mapped ?? null;
}
