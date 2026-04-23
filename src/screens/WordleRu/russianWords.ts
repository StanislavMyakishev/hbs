import words from './words.json' with { type: 'json' };

export const RUSSIAN_WORD_SET = new Set<string>(words);
