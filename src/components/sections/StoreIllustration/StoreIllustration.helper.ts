import type { CSSProperties } from 'react';

/* Las vistas reciben el aviso una detrás de otra. */
export function buildDelayStyle(seconds: number): CSSProperties {
  return { '--view-delay': `${seconds}s` } as CSSProperties;
}
