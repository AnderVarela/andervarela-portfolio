import { useEffect, useState } from 'react';

import { PROFILE_TIME_ZONE } from '@/content/profile';

const REFRESH_MILLISECONDS = 20_000;

const TIME_FORMAT = new Intl.DateTimeFormat('es-ES', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: PROFILE_TIME_ZONE,
});

export function useLocalTime(): string {
  const [time, setTime] = useState(() => TIME_FORMAT.format(new Date()));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(TIME_FORMAT.format(new Date()));
    }, REFRESH_MILLISECONDS);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return time;
}
