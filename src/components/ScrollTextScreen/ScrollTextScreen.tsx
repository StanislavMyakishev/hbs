import { motion, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { FormattedMessage } from 'react-intl';

import { useSnapScrollContainer } from '../../scroll/useSnapScrollContainer';

import styles from './ScrollTextScreen.module.css';

import type { ScreenProps } from '../../screens/types';

interface ScrollTextScreenProps extends ScreenProps {
  messageId: string;
  defaultMessage: string;
}

const TITLE_EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export function ScrollTextScreen({ id, messageId, defaultMessage }: ScrollTextScreenProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const containerRef = useSnapScrollContainer();
  const reduced = useReducedMotion();
  const reduceMotion = reduced ?? false;

  return (
    <section id={id} ref={trackRef} className={styles.track}>
      <div className={styles.sticky}>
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
