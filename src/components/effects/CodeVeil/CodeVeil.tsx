import { useCallback } from 'react';

import { CodeVeilEffect } from '@/effects/CodeVeilEffect';
import { useCodeEffect } from '@/effects/useCodeEffect';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

import styles from './CodeVeil.module.css';

/* Cubre la imagen que la contiene con código y la descubre al entrar en pantalla. */
export function CodeVeil() {
  const effectReference = useCodeEffect<HTMLSpanElement>(
    useCallback((host) => (prefersReducedMotion() ? null : new CodeVeilEffect(host)), []),
  );

  return <span ref={effectReference} aria-hidden="true" className={styles.veil} />;
}
