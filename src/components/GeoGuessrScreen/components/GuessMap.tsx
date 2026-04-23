import { useEffect } from 'react';
import { MapContainer, Marker, Polyline, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import styles from '../GeoGuessrScreen.module.css';
import '../leafletSetup';

import type { LatLng } from '../useGeoGame';

interface MapClickHandlerProps {
  enabled: boolean;
  onPick: (guess: LatLng) => void;
}

function MapClickHandler({ enabled, onPick }: MapClickHandlerProps) {
  useMapEvents({
    click(e) {
      if (!enabled) {
        return;
      }
      onPick({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

interface FitBoundsProps {
  a: LatLng;
  b: LatLng;
  reduceMotion: boolean;
}

function FitBounds({ a, b, reduceMotion }: FitBoundsProps) {
  const map = useMap();
  useEffect(() => {
    const bounds = [[a.lat, a.lng] as [number, number], [b.lat, b.lng] as [number, number]];
    map.fitBounds(bounds, { padding: [40, 40], animate: !reduceMotion, maxZoom: 12 });
  }, [map, a.lat, a.lng, b.lat, b.lng, reduceMotion]);
  return null;
}

interface GuessMapProps {
  target: LatLng;
  initialCenter: [number, number];
  initialZoom: number;
  phase: 'idle' | 'submitted';
  guess: LatLng | null;
  reduceMotion: boolean;
  onPick: (guess: LatLng) => void;
}

export function GuessMap({
  target,
  initialCenter,
  initialZoom,
  phase,
  guess,
  reduceMotion,
  onPick,
}: GuessMapProps) {
  const showResult = phase === 'submitted' && guess !== null;

  return (
    <div aria-label="Карта для выбора места" className={styles.mapShell ?? ''} role="application">
      <MapContainer
        center={initialCenter}
        className={styles.map ?? ''}
        scrollWheelZoom
        zoom={initialZoom}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler enabled={phase === 'idle'} onPick={onPick} />
        {guess ? <Marker position={[guess.lat, guess.lng]} /> : null}
        {showResult ? (
          <>
            <Marker position={[target.lat, target.lng]} />
            <Polyline
              pathOptions={{ color: '#60a5fa', weight: 3 }}
              positions={[
                [guess.lat, guess.lng],
                [target.lat, target.lng],
              ]}
            />
            <FitBounds a={guess} b={target} reduceMotion={reduceMotion} />
          </>
        ) : null}
      </MapContainer>
    </div>
  );
}
