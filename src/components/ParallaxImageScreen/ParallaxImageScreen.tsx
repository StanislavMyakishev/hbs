import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FormattedMessage } from 'react-intl';

import { useSnapScrollContainer } from '../../scroll/useSnapScrollContainer';

import styles from './ParallaxImageScreen.module.css';

import type { ScreenProps } from '../../screens/types';

interface ParallaxImageScreenProps extends ScreenProps {
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  messageId: string;
  defaultMessage: string;
}

const TITLE_EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export function ParallaxImageScreen({
  id,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  messageId,
  defaultMessage,
}: ParallaxImageScreenProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const containerRef = useSnapScrollContainer();
  const reduced = useReducedMotion();
  const reduceMotion = reduced ?? false;

  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-6%', '10%']);
  const scale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1.08, 1.14]);

  /** Keep image legible: multiply a light gradient (CSS), not a near-opaque black layer. */
  const overlayOpacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.5, 0.78, 1],
    reduceMotion ? [0.85, 0.85, 0.65, 0.45, 0.35] : [1, 0.82, 0.55, 0.38, 0.28],
  );

  return (
    <section id={id} ref={trackRef} className={styles.track}>
      <div className={styles.sticky}>
        <motion.div className={styles.bgWrap} style={{ y, scale }}>
          <img
            alt={imageAlt}
            className={styles.bg}
            height={imageHeight}
            src={imageSrc}
            width={imageWidth}
          />
        </motion.div>
        <motion.div aria-hidden className={styles.overlay} style={{ opacity: overlayOpacity }} />
        <div className={styles.content}>
          <motion.h1
            className={styles.title}
            initial={reduceMotion ? false : { filter: 'blur(4px)', opacity: 0, x: -40 }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              ease: TITLE_EASE,
            }}
            viewport={{ amount: 0.45, once: true, root: containerRef }}
            whileInView={
              reduceMotion ? { opacity: 1, x: 0 } : { filter: 'blur(0px)', opacity: 1, x: 0 }
            }
          >
            <FormattedMessage defaultMessage={defaultMessage} id={messageId} />
          </motion.h1>
        </div>
      </div>
    </section>
  );
}
