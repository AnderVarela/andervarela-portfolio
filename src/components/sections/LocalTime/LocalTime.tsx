import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { PROFILE_CITY } from '@/content/profile';

import { useLocalTime } from './LocalTime.helper';

/* La hora que es donde vive Ander, para saber si es buen momento para escribirle. */
export function LocalTime() {
  const time = useLocalTime();

  return <Text kind={TextTypes.Code} label={`${PROFILE_CITY}, ${time}`} tone={TextTones.Muted} />;
}
