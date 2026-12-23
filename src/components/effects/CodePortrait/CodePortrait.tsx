import { useCallback, useRef, useState } from 'react';

import {
  ABOUT_PORTRAIT_SIZES,
  HERO_PORTRAIT_SIZES,
  PORTRAIT_AVIF_SOURCES,
  PORTRAIT_FALLBACK_URL,
  PORTRAIT_HEIGHT,
  PORTRAIT_WEBP_SOURCES,
  PORTRAIT_WIDTH,
} from '@/content/portrait';
import { CodePortraitEffect } from '@/effects/CodePortraitEffect';
import { useCodeEffect } from '@/effects/useCodeEffect';
import { joinClassNames } from '@/utils/classNames';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

import styles from './CodePortrait.module.css';

interface CodePortraitProps {
  description: string;
  /* El de la portada se carga cuanto antes, tiene más detalle y deja asomar la cara. */
  isHeroPortrait?: boolean;
}

/* El retrato de Ander dibujado con código; al pasar el cursor asoma la foto. */
export function CodePortrait({ description, isHeroPortrait = false }: CodePortraitProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imageReference = useRef<HTMLImageElement>(null);
  const sizes = isHeroPortrait ? HERO_PORTRAIT_SIZES : ABOUT_PORTRAIT_SIZES;
  const effectReference = useCodeEffect<HTMLSpanElement>(
    useCallback(
      (host) =>
        imageReference.current &&
        new CodePortraitEffect(host, {
          image: imageReference.current,
          isHeroPortrait,
          isStill: prefersReducedMotion(),
        }),
      [isHeroPortrait],
    ),
  );

  return (
    <>
      <div className={styles.photo}>
        {/* Una miniatura borrosa, incluida en el CSS, ocupa el sitio hasta que llega la foto. */}
        <span
          aria-hidden="true"
          className={joinClassNames(styles.placeholder, isLoaded && styles.placeholderHidden)}
        />
        <picture>
          <source type="image/avif" srcSet={PORTRAIT_AVIF_SOURCES} sizes={sizes} />
          <img
            ref={imageReference}
            srcSet={PORTRAIT_WEBP_SOURCES}
            sizes={sizes}
            src={PORTRAIT_FALLBACK_URL}
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            alt={description}
            loading={isHeroPortrait ? 'eager' : 'lazy'}
            fetchPriority={isHeroPortrait ? 'high' : 'auto'}
            className={styles.image}
            onLoad={() => {
              setIsLoaded(true);
            }}
          />
        </picture>
      </div>
      <span ref={effectReference} aria-hidden="true" className={styles.code} />
    </>
  );
}
