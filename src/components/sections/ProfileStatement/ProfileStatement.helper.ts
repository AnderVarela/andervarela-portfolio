import type { CSSProperties } from 'react';

/* Punto del recorrido, de 0 a 1, en el que le toca encenderse a cada palabra. */
export function buildWordStyle(wordIndex: number, wordCount: number): CSSProperties {
  return { '--word-start': wordIndex / wordCount } as CSSProperties;
}
