import { animate, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';

import styles from '../GeoGuessrScreen.module.css';

import type { LatLng } from '../useGeoGame';

interface ResultCardProps {
  target: LatLng;
  locationLabel?: string;
  distanceKm: number;
  score: number;
  reduceMotion: boolean;
}

export function ResultCard({
  target,
  locationLabel,
  distanceKm,
  score,
  reduceMotion,
}: ResultCardProps) {
  const intl = useIntl();
  const count = useMotionValue(0);
  const [displayScore, setDisplayScore] = useState(0);

  useMotionValueEvent(count, 'change', (v) => {
    setDisplayScore(Math.round(v));
  });

  useEffect(() => {
    if (reduceMotion) {
      count.jump(score);
      return;
    }
    count.jump(0);
    const controls = animate(count, score, { duration: 0.9, ease: 'easeOut' });
    return () => {
      controls.stop();
    };
  }, [count, reduceMotion, score]);

  const distanceLabel =
    distanceKm < 1
      ? intl.formatMessage(
          { defaultMessage: '{meters} м', id: 'geo.distanceM' },
          {
            meters: Math.round(distanceKm * 1000),
          },
        )
      : intl.formatMessage(
          { defaultMessage: '{km} км', id: 'geo.distanceKm' },
          { km: distanceKm.toFixed(2) },
        );

  const locationLine = locationLabel
    ? intl.formatMessage(
        {
          defaultMessage: '{label} · {lat}, {lng}',
          id: 'geo.resultLocationLabeled',
        },
        { label: locationLabel, lat: target.lat, lng: target.lng },
      )
    : intl.formatMessage(
        { defaultMessage: '{lat}, {lng}', id: 'geo.resultLocationCoords' },
        { lat: target.lat, lng: target.lng },
      );

  return (
    <div className={styles.result}>
      <div className={styles.resultRow}>
        <span className={styles.resultLabel}>
          <FormattedMessage defaultMessage="Расстояние" id="geo.distance" />
        </span>
        <span className={styles.resultValue}>{distanceLabel}</span>
      </div>
      <div className={styles.resultRow}>
        <span className={styles.resultLabel}>
          <FormattedMessage defaultMessage="Очки" id="geo.score" />
        </span>
        <span className={styles.resultValue}>{displayScore}</span>
      </div>
      <p className={styles.resultSub}>{locationLine}</p>
    </div>
  );
}
