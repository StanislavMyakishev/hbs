import Duck1 from './Duck1';
import Duck2 from './Duck2';
import Geo1 from './Geo1';
import Geo2 from './Geo2';
import Geo3 from './Geo3';
import Hello from './Hello';
import OutroAllGames from './OutroAllGames';
import OutroBirthday from './OutroBirthday';
import OutroGift from './OutroGift';
import OutroTelegram from './OutroTelegram';
import PlayWebGames from './PlayWebGames';
import There from './There';
import WordleRu from './WordleRu';

import type { ScreenDef } from './types';

const afterGeo3 = {
  requiresWordle: true,
  requiresGeo1: true,
  requiresGeo2: true,
  requiresGeo3: true,
} as const;

export const screens: ScreenDef[] = [
  { id: 'hello', Component: Hello },
  { id: 'there', Component: There },
  { id: 'duck1', Component: Duck1 },
  { id: 'duck2', Component: Duck2 },
  { id: 'playWebGames', Component: PlayWebGames },
  { id: 'wordleRu', Component: WordleRu },
  { id: 'geo1', Component: Geo1, requiresWordle: true },
  { id: 'geo2', Component: Geo2, requiresWordle: true, requiresGeo1: true },
  {
    id: 'geo3',
    Component: Geo3,
    requiresWordle: true,
    requiresGeo1: true,
    requiresGeo2: true,
  },
  { id: 'outroAllGames', Component: OutroAllGames, ...afterGeo3 },
  { id: 'outroGift', Component: OutroGift, ...afterGeo3 },
  { id: 'outroTelegram', Component: OutroTelegram, ...afterGeo3 },
  { id: 'outroBirthday', Component: OutroBirthday, ...afterGeo3 },
];
