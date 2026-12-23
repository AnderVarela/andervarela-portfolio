import { useCallback } from 'react';

import portraitUrl from '@/assets/portrait/ander.webp';
import { CodePortraitEffect } from '@/effects/CodePortraitEffect';
import { useCodeEffect } from '@/effects/useCodeEffect';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

import styles from './CodePortrait.module.css';

const PORTRAIT_WIDTH = 1400;
const PORTRAIT_HEIGHT = 1766;

interface CodePortraitProps {
  description: string;
  /* El de la portada se carga cuanto antes, tiene más detalle y deja asomar la cara. */
  isHeroPortrait?: boolean;
}

/* El retrato de Ander dibujado con código; al pasar el cursor asoma la foto. */
export function CodePortrait({ description, isHeroPortrait = false }: CodePortraitProps) {
  const effectReference = useCodeEffect<HTMLSpanElement>(
    useCallback(
      (host) =>
        new CodePortraitEffect(host, {
          imageUrl: portraitUrl,
          isHeroPortrait,
          isStill: prefersReducedMotion(),
        }),
      [isHeroPortrait],
    ),
  );

  return (
    <>
      <img
        src={portraitUrl}
        width={PORTRAIT_WIDTH}
        height={PORTRAIT_HEIGHT}
        alt={description}
        loading={isHeroPortrait ? 'eager' : 'lazy'}
        fetchPriority={isHeroPortrait ? 'high' : 'auto'}
        className={styles.photo}
      />
      <span ref={effectReference} aria-hidden="true" className={styles.code} />
    </>
  );
}
