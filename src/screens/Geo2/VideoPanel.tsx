import { useCallback, useEffect, useRef, type CSSProperties } from 'react';
import { FormattedMessage } from 'react-intl';

import styles from '../../components/GeoGuessrScreen/GeoGuessrScreen.module.css';
import { publicUrl } from '../../publicUrl';

const DEFAULT_SRC = publicUrl('geo/lyuda.mp4');
const DEFAULT_POSTER = publicUrl('geo/lyuda-poster.jpg');
const DEFAULT_CREDIT_ID = 'geo2.credit';
const DEFAULT_CREDIT_DEFAULT = 'Видео: архив. Карта: © участники OpenStreetMap';

export interface VideoPanelProps {
  inView: boolean;
  reduceMotion: boolean;
  /** Public URL for the video (served from /public). */
  src?: string;
  poster?: string;
  creditMessageId?: string;
  creditDefaultMessage?: string;
  /** CSS aspect-ratio value, e.g. `308 / 360`. When omitted, uses shared 9/16 layout. */
  videoAspectRatio?: string;
}

export function VideoPanel({
  inView,
  reduceMotion,
  src = DEFAULT_SRC,
  poster = DEFAULT_POSTER,
  creditMessageId = DEFAULT_CREDIT_ID,
  creditDefaultMessage = DEFAULT_CREDIT_DEFAULT,
  videoAspectRatio,
}: VideoPanelProps) {
  const ref = useRef<HTMLVideoElement | null>(null);

  const videoStyle: CSSProperties | undefined = videoAspectRatio
    ? { aspectRatio: videoAspectRatio }
    : undefined;

  const togglePlayPause = useCallback(() => {
    const v = ref.current;
    if (!v) {
      return;
    }
    if (v.paused) {
      v.muted = false;
      void v.play().catch(() => {
        /* play may be blocked until user gesture; ignore */
      });
    } else {
      v.pause();
    }
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) {
      return;
    }
    if (inView) {
      v.muted = false;
      void v.play().catch(() => {
        /* unmuted autoplay may be blocked; ignore */
      });
    } else {
      v.pause();
    }
  }, [inView]);

  return (
    <div className={styles.videoWrap}>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- source clips have no caption tracks */}
      <video
        ref={ref}
        autoPlay={!reduceMotion}
        className={styles.video}
        disablePictureInPicture
        playsInline
        poster={poster}
        preload="metadata"
        src={src}
        style={videoStyle}
        onClick={togglePlayPause}
        onEnded={() => {
          ref.current?.pause();
        }}
      />
      <p className={styles.photoCredit}>
        <FormattedMessage defaultMessage={creditDefaultMessage} id={creditMessageId} />
      </p>
    </div>
  );
}
