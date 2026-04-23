import { useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

import { GeoGuessrScreen } from '../../components/GeoGuessrScreen/GeoGuessrScreen';
import {
  GEOGUESSR_DEFAULT_CENTER,
  GEOGUESSR_DEFAULT_ZOOM,
} from '../../components/GeoGuessrScreen/mapDefaults';
import { useProgress } from '../../progress/useProgress';
import { publicUrl } from '../../publicUrl';
import { useSectionInView } from '../../scroll/useSectionInView';
import { useSnapScrollContainer } from '../../scroll/useSnapScrollContainer';
import { VideoPanel } from '../Geo2/VideoPanel';

import type { ScreenProps } from '../types';

/** Midtown Manhattan — representative “New York” pin. */
const TARGET = { lat: 40.758896, lng: -73.98513 };

export default function Geo3({ id }: ScreenProps) {
  const containerRef = useSnapScrollContainer();
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useSectionInView(sectionRef, containerRef, 0.25);
  const reduced = useReducedMotion();
  const reduceMotion = reduced ?? false;
  const { markGeo3Guessed } = useProgress();

  return (
    <GeoGuessrScreen
      ref={sectionRef}
      guessedTitle={{
        id: 'screen.geo3.titleGuessed',
        defaultMessage: 'Ну по-любому где-то в Нью Йорке опять',
      }}
      id={id}
      idleTitle={{
        id: 'screen.geo3.title',
        defaultMessage: 'Ну а это?',
      }}
      initialCenter={GEOGUESSR_DEFAULT_CENTER}
      initialZoom={GEOGUESSR_DEFAULT_ZOOM}
      mediaPanel={
        <VideoPanel
          creditDefaultMessage="Видео: мем. Карта: © участники OpenStreetMap"
          creditMessageId="geo3.credit"
          inView={inView}
          poster={publicUrl('geo/meme-poster.jpg')}
          reduceMotion={reduceMotion}
          src={publicUrl('geo/meme.mp4')}
          videoAspectRatio="308 / 360"
        />
      }
      target={TARGET}
      onGuessed={markGeo3Guessed}
    />
  );
}
