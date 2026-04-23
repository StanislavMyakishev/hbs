import { ScrollTextScreen } from '../../components/ScrollTextScreen/ScrollTextScreen';

import type { ScreenProps } from '../types';

export default function OutroAllGames({ id }: ScreenProps) {
  return (
    <ScrollTextScreen
      defaultMessage="Кажется ты прошел все игры"
      id={id}
      messageId="screen.outro.allGames"
    />
  );
}
