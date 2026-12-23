import { useCallback } from 'react';

import { CursorCodeEffect } from '@/effects/CursorCodeEffect';
import { useCodeEffect } from '@/effects/useCodeEffect';
import { hasPrecisePointer, prefersReducedMotion } from '@/utils/mediaPreferences';

import styles from './CursorCode.module.css';

/* Código que se enciende en el fondo de la página alrededor del cursor. */
export function CursorCode() {
  const effectReference = useCodeEffect<HTMLDivElement>(
    useCallback((host) => {
      if (prefersReducedMotion() || !hasPrecisePointer()) return null;
      return new CursorCodeEffect(host, styles.active ?? '');
    }, []),
  );

  return <div ref={effectReference} aria-hidden="true" className={styles.spot} />;
}
