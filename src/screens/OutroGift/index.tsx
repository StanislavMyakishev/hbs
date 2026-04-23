import { ScrollTextScreen } from '../../components/ScrollTextScreen/ScrollTextScreen';

import type { ScreenProps } from '../types';

export default function OutroGift({ id }: ScreenProps) {
  return (
    <ScrollTextScreen
      defaultMessage="И как именинник заслуживаешь подарок"
      id={id}
      messageId="screen.outro.gift"
    />
  );
}
