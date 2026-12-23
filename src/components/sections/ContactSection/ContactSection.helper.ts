import type { CSSProperties } from 'react';

import { WORD_OUTLINES } from '@/effects/wordOutlines.data';

const OUTLINE_UNITS_PER_EM = 1000;
/* Ancho medio de una letra de la fuente ancha, para un titular del que no hay contorno. */
const AVERAGE_LETTER_WIDTH = 0.7;

/* Ancho del titular en veces su tamaño de letra: con él, el CSS lo ajusta a toda la línea. */
export function buildTitleStyle(title: string): CSSProperties {
  const outline = WORD_OUTLINES[title];
  const width = outline
    ? outline.width / OUTLINE_UNITS_PER_EM
    : title.length * AVERAGE_LETTER_WIDTH;

  return { '--title-width': width } as CSSProperties;
}
