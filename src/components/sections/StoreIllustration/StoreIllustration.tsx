import shapes from '@/styles/illustration.module.css';

import { buildDelayStyle } from './StoreIllustration.helper';
import styles from './StoreIllustration.module.css';

/* Un estado central que avisa a cada vista por separado. */
export function StoreIllustration() {
  return (
    <>
      <path className={shapes.wire} d="M200 110C200 55 180 47 134 47" />
      <path
        className={styles.pulse}
        pathLength="100"
        style={buildDelayStyle(0)}
        d="M200 110C200 55 180 47 134 47"
      />
      <path className={shapes.wire} d="M200 110C200 55 220 47 266 47" />
      <path
        className={styles.pulse}
        pathLength="100"
        style={buildDelayStyle(1.5)}
        d="M200 110C200 55 220 47 266 47"
      />
      <path className={shapes.wire} d="M200 110C200 165 220 173 266 173" />
      <path
        className={styles.pulse}
        pathLength="100"
        style={buildDelayStyle(3)}
        d="M200 110C200 165 220 173 266 173"
      />
      <path className={shapes.wire} d="M200 110C200 165 180 173 134 173" />
      <path
        className={styles.pulse}
        pathLength="100"
        style={buildDelayStyle(4.5)}
        d="M200 110C200 165 180 173 134 173"
      />
      <circle className={shapes.accentFill} cx="200" cy="110" r="38" />
      <text className={styles.storeLabel} x="200" y="115">
        store
      </text>
      <g className={styles.view} style={buildDelayStyle(0)}>
        <rect className={shapes.box} x="22" y="24" width="112" height="46" rx="9" />
        <text className={shapes.label} x="78" y="52">
          List
        </text>
      </g>
      <g className={styles.view} style={buildDelayStyle(1.5)}>
        <rect className={shapes.box} x="266" y="24" width="112" height="46" rx="9" />
        <text className={shapes.label} x="322" y="52">
          Filter
        </text>
      </g>
      <g className={styles.view} style={buildDelayStyle(3)}>
        <rect className={shapes.box} x="266" y="150" width="112" height="46" rx="9" />
        <text className={shapes.label} x="322" y="178">
          Detail
        </text>
      </g>
      <g className={styles.view} style={buildDelayStyle(4.5)}>
        <rect className={shapes.box} x="22" y="150" width="112" height="46" rx="9" />
        <text className={shapes.label} x="78" y="178">
          Total
        </text>
      </g>
    </>
  );
}
