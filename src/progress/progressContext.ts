import { createContext } from 'react';

export interface ProgressValue {
  wordleSolved: boolean;
  markWordleSolved: () => void;
  geo1Guessed: boolean;
  markGeo1Guessed: () => void;
  geo2Guessed: boolean;
  markGeo2Guessed: () => void;
  geo3Guessed: boolean;
  markGeo3Guessed: () => void;
}

export const ProgressContext = createContext<ProgressValue | null>(null);
