import { GeoGuessrScreen } from '../../components/GeoGuessrScreen/GeoGuessrScreen';
import { useProgress } from '../../progress/useProgress';

import { PhotoPanel } from './PhotoPanel';
import { INITIAL_MAP_CENTER, INITIAL_ZOOM, LOCATION_LABEL, TARGET_FUSHIMI } from './constants';

import type { ScreenProps } from '../types';

export default function Geo1({ id }: ScreenProps) {
  const { markGeo1Guessed } = useProgress();

  return (
    <GeoGuessrScreen
      guessedTitle={{
        id: 'screen.geo.titleGuessed',
        defaultMessage: 'Мы умчали оттуда кабанчиком',
      }}
      id={id}
      idleTitle={{
        id: 'screen.geo.title',
        defaultMessage: 'Помнишь где это было?',
      }}
      initialCenter={INITIAL_MAP_CENTER}
      initialZoom={INITIAL_ZOOM}
      locationLabel={LOCATION_LABEL}
      mediaPanel={<PhotoPanel />}
      target={TARGET_FUSHIMI}
      onGuessed={markGeo1Guessed}
    />
  );
}
