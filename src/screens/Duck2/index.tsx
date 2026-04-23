import { ParallaxImageScreen } from '../../components/ParallaxImageScreen/ParallaxImageScreen';
import { publicUrl } from '../../publicUrl';

import type { ScreenProps } from '../types';

export default function Duck2({ id }: ScreenProps) {
  return (
    <ParallaxImageScreen
      defaultMessage="И прикольные поздравления"
      id={id}
      imageAlt="Поздравительный слайд"
      imageHeight={898}
      imageSrc={publicUrl('first_slide.png')}
      imageWidth={1602}
      messageId="screen.duck2"
    />
  );
}
