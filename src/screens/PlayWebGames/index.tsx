import { ScrollTextScreen } from '../../components/ScrollTextScreen/ScrollTextScreen';

import type { ScreenProps } from '../types';

export default function PlayWebGames({ id }: ScreenProps) {
  return (
    <ScrollTextScreen
      defaultMessage="Давай поиграем в веб игры"
      id={id}
      messageId="screen.playWebGames"
    />
  );
}
