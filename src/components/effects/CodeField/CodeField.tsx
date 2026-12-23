import { useCallback } from 'react';

import { CodeFieldEffect, type CodeFieldPlacement } from '@/effects/CodeFieldEffect';
import { useCodeEffect } from '@/effects/useCodeEffect';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

import styles from './CodeField.module.css';

/* Los textos marcados con este atributo se leen sin ruido detrás. */
const CALM_SELECTOR = '[data-calm]';

interface CodeFieldProps {
  placement: CodeFieldPlacement;
}

/* Fondo de curvas de nivel hechas con código para las secciones plateadas. */
export function CodeField({ placement }: CodeFieldProps) {
  const effectReference = useCodeEffect<HTMLDivElement>(
    useCallback(
      (host) =>
        new CodeFieldEffect(host, {
          placement,
          calmSelector: CALM_SELECTOR,
          isStill: prefersReducedMotion(),
        }),
      [placement],
    ),
  );

  return <div ref={effectReference} aria-hidden="true" className={styles.field} />;
}
