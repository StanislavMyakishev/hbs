import { ScrollTextScreen } from '../../components/ScrollTextScreen/ScrollTextScreen';

import type { ScreenProps } from '../types';

export default function There({ id }: ScreenProps) {
  return (
    <ScrollTextScreen
      defaultMessage="Я долго думал как тебя поздравить"
      id={id}
      messageId="screen.there"
    />
  );
}
