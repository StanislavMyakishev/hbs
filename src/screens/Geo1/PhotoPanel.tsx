import { FormattedMessage } from 'react-intl';

import styles from '../../components/GeoGuessrScreen/GeoGuessrScreen.module.css';

import { IMAGE_SRC } from './constants';

export function PhotoPanel() {
  return (
    <div className={styles.photoWrap}>
      <img
        alt="Fushimi Inari Taisha — tunnel of torii gates, Kyoto"
        className={styles.photo}
        decoding="async"
        src={IMAGE_SRC}
      />
      <p className={styles.photoCredit}>
        <FormattedMessage
          defaultMessage="Фото: Chris Gladis (Flickr / Wikimedia Commons), CC BY 2.0. Карта: © участники OpenStreetMap"
          id="geo.credit"
        />
      </p>
    </div>
  );
}
