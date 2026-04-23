import { ScrollTextScreen } from '../../components/ScrollTextScreen/ScrollTextScreen';

import type { ScreenProps } from '../types';

export default function OutroBirthday({ id }: ScreenProps) {
  return (
    <ScrollTextScreen
      defaultMessage="С Днём рождения! 🎉"
      id={id}
      messageId="screen.outro.birthday"
    />
  );
}
