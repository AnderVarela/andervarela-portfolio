import { useCallback } from 'react';

import { CodeWordEffect } from '@/effects/CodeWordEffect';
import { useCodeEffect } from '@/effects/useCodeEffect';
import { WORD_OUTLINES } from '@/effects/wordOutlines.data';
import { joinClassNames } from '@/utils/classNames';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

import styles from './CodeWord.module.css';

interface CodeWordProps {
  word: string;
  className?: string;
  fillsFromEnd?: boolean;
  followsScroll?: boolean;
}

/*
 * Palabra cuyas letras se rellenan de código. Es solo dibujo: el titular que la contiene
 * lleva el texto para los lectores de pantalla.
 */
export function CodeWord({
  word,
  className,
  fillsFromEnd = false,
  followsScroll = false,
}: CodeWordProps) {
  const effectReference = useCodeEffect<HTMLSpanElement>(
    useCallback(
      (host) => {
        const outline = WORD_OUTLINES[word];
        if (!outline || prefersReducedMotion()) return null;
        return new CodeWordEffect(host, { outline, fillsFromEnd, followsScroll });
      },
      [word, fillsFromEnd, followsScroll],
    ),
  );

  return (
    <span aria-hidden="true" className={joinClassNames(styles.word, className)}>
      {word}
      <span ref={effectReference} className={styles.code} />
    </span>
  );
}
