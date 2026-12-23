import shapes from '@/styles/illustration.module.css';

import styles from './ContractIllustration.module.css';

/* Front y back se comunican a través del contrato que han acordado. */
export function ContractIllustration() {
  return (
    <>
      <path className={shapes.wire} d="M100 92H300M100 128H300" />
      <circle className={styles.request} cx="104" cy="92" r="6" />
      <circle className={styles.response} cx="296" cy="128" r="6" />
      <rect className={shapes.box} x="16" y="66" width="84" height="88" rx="9" />
      <text className={shapes.label} x="58" y="115">
        Front
      </text>
      <rect className={shapes.box} x="300" y="66" width="84" height="88" rx="9" />
      <text className={shapes.label} x="342" y="115">
        Back
      </text>
      <rect className={styles.contract} x="137" y="46" width="126" height="128" rx="9" />
      <path className={styles.contractRule} d="M137 78H263" />
      <text className={styles.contractLine} x="151" y="67">
        GET /items
      </text>
      <text className={styles.contractLine} x="151" y="105">
        id: number
      </text>
      <text className={styles.contractLine} x="151" y="131">
        name: string
      </text>
      <text className={styles.contractLine} x="151" y="157">
        Item[]
      </text>
    </>
  );
}
