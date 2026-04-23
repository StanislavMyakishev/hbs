import { ScrollTextScreen } from '../../components/ScrollTextScreen/ScrollTextScreen';

import type { ScreenProps } from '../types';

export default function OutroTelegram({ id }: ScreenProps) {
  return (
    <ScrollTextScreen
      defaultMessage="Напиши мне «Где подарок?» в телеге :)"
      id={id}
      messageId="screen.outro.telegram"
    />
  );
}
