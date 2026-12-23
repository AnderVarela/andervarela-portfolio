import shapes from '@/styles/illustration.module.css';

import { buildPieceStyle } from './ComponentsIllustration.helper';
import styles from './ComponentsIllustration.module.css';

/* Piezas de interfaz sueltas que encajan en la misma rejilla. */
export function ComponentsIllustration() {
  return (
    <>
      <g className={styles.piece} style={buildPieceStyle(-16, 9, -9)}>
        <rect className={shapes.accentFill} x="40" y="40" width="93" height="40" rx="9" />
        <path className={shapes.onAccentStroke} d="M66 60h41" />
      </g>
      <g className={styles.piece} style={buildPieceStyle(14, -15, 7)}>
        <rect className={shapes.box} x="147" y="40" width="213" height="40" rx="9" />
        <path className={shapes.stroke} d="M163 60h74" />
        <circle className={shapes.stroke} cx="338" cy="58" r="6" />
        <path className={shapes.stroke} d="M342.5 62.5l5 5" />
      </g>
      <g className={styles.piece} style={buildPieceStyle(-22, -7, 12)}>
        <rect className={shapes.box} x="40" y="90" width="93" height="90" rx="9" />
        <circle className={shapes.mutedFill} cx="66" cy="116" r="11" />
        <path className={shapes.stroke} d="M87 112h30M87 121h20M56 146h62M56 160h44" />
      </g>
      <g className={styles.piece} style={buildPieceStyle(18, 14, -6)}>
        <rect className={shapes.box} x="147" y="90" width="93" height="40" rx="9" />
        <rect className={shapes.textFill} x="165" y="100" width="36" height="20" rx="10" />
        <circle className={shapes.backgroundFill} cx="191" cy="110" r="7" />
        <path className={shapes.stroke} d="M211 110h14" />
      </g>
      <g className={styles.piece} style={buildPieceStyle(12, -16, 10)}>
        <rect className={shapes.box} x="253" y="90" width="107" height="40" rx="9" />
        <path className={shapes.strongStroke} d="M270 110l6 6 11-13" />
        <path className={shapes.stroke} d="M300 110h42" />
      </g>
      <g className={styles.piece} style={buildPieceStyle(-9, 17, 5)}>
        <rect className={shapes.box} x="147" y="140" width="213" height="40" rx="9" />
        <path className={shapes.strongStroke} d="M163 160h50" />
        <path className={shapes.stroke} d="M237 160h42M301 160h42" />
      </g>
    </>
  );
}
