import { ScrollTextScreen } from '../../components/ScrollTextScreen/ScrollTextScreen';

import type { ScreenProps } from '../types';

export default function Hello({ id }: ScreenProps) {
  return <ScrollTextScreen defaultMessage="Привет, Стёпик" id={id} messageId="screen.hello" />;
}
