import type { CSSProperties } from 'react';

/* Desde dónde llega cada pieza: desplazamiento en píxeles y giro en grados. */
export function buildPieceStyle(x: number, y: number, rotation: number): CSSProperties {
  return {
    '--piece-x': `${x}px`,
    '--piece-y': `${y}px`,
    '--piece-rotation': `${rotation}deg`,
  } as CSSProperties;
}
