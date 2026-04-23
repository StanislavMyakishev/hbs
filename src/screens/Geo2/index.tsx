import { useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

import { GeoGuessrScreen } from '../../components/GeoGuessrScreen/GeoGuessrScreen';
import {
  GEOGUESSR_DEFAULT_CENTER,
  GEOGUESSR_DEFAULT_ZOOM,
} from '../../components/GeoGuessrScreen/mapDefaults';
import { useProgress } from '../../progress/useProgress';
import { useSectionInView } from '../../scroll/useSectionInView';
import { useSnapScrollContainer } from '../../scroll/useSnapScrollContainer';

import { VideoPanel } from './VideoPanel';

import type { ScreenProps } from '../types';

const TARGET = { lat: 59.986056, lng: 29.797028 };

export default function Geo2({ id }: ScreenProps) {
  const containerRef = useSnapScrollContainer();
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useSectionInView(sectionRef, containerRef, 0.25);
  const reduced = useReducedMotion();
  const reduceMotion = reduced ?? false;
  const { markGeo2Guessed } = useProgress();

  return (
    <GeoGuessrScreen
      ref={sectionRef}
      guessedTitle={{
        id: 'screen.geo2.titleGuessed',
        defaultMessage: 'Было и такое время',
      }}
      id={id}
      idleTitle={{
        id: 'screen.geo2.title',
        defaultMessage: 'А это где было?',
      }}
      initialCenter={GEOGUESSR_DEFAULT_CENTER}
      initialZoom={GEOGUESSR_DEFAULT_ZOOM}
      mediaPanel={<VideoPanel inView={inView} reduceMotion={reduceMotion} />}
      target={TARGET}
      onGuessed={markGeo2Guessed}
    />
  );
}
