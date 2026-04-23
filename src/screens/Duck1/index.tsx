import { ParallaxImageScreen } from '../../components/ParallaxImageScreen/ParallaxImageScreen';
import { publicUrl } from '../../publicUrl';

import type { ScreenProps } from '../types';

export default function Duck1({ id }: ScreenProps) {
  return (
    <ParallaxImageScreen
      defaultMessage="Но потом вспомнил, что ты любишь мемы"
      id={id}
      imageAlt="Мем"
      imageHeight={696}
      imageSrc={publicUrl('first_meme.jpg')}
      imageWidth={700}
      messageId="screen.duck1"
    />
  );
}
