import type { ComponentType } from 'react';

export interface ScreenProps {
  id: string;
}

export interface ScreenDef {
  id: string;
  Component: ComponentType<ScreenProps>;
  /** When true, screen is omitted from the snap flow until Wordle is solved. */
  requiresWordle?: boolean;
  /** When true, screen is omitted until the first geoguessr screen is completed. */
  requiresGeo1?: boolean;
  /** When true, screen is omitted until the second geoguessr screen is completed. */
  requiresGeo2?: boolean;
  /** When true, screen is omitted until the third geoguessr screen is completed. */
  requiresGeo3?: boolean;
}
