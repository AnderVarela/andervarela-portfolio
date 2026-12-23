import shapes from '@/styles/illustration.module.css';

import styles from './PipelineIllustration.module.css';

/* Los commits pasan tres controles; el que falla no llega a main. */
export function PipelineIllustration() {
  return (
    <>
      <path className={shapes.wire} d="M20 110H318" />
      <path className={styles.gate} d="M84 74V146" />
      <text className={shapes.label} x="84" y="60">
        Husky
      </text>
      <path className={styles.gate} d="M168 74V146" />
      <text className={shapes.label} x="168" y="172">
        Commitlint
      </text>
      <path className={styles.gate} d="M252 74V146" />
      <text className={shapes.label} x="252" y="60">
        Playwright
      </text>
      <rect className={shapes.box} x="318" y="84" width="66" height="52" rx="9" />
      <text className={shapes.label} x="351" y="115">
        main
      </text>
      <circle className={styles.validCommit} cx="20" cy="110" r="9" />
      <g className={styles.rejectedCommit}>
        <circle className={styles.rejectedCircle} cx="20" cy="110" r="9" />
        <path className={styles.rejectedCross} d="M16.5 106.5l7 7M23.5 106.5l-7 7" />
      </g>
    </>
  );
}
