import { SectionLight } from '@/components/layout/SectionLight/SectionLight';
import { useTranslation } from '@/i18n/useTranslation';

import { buildWordStyle } from './ProfileStatement.helper';
import styles from './ProfileStatement.module.css';

/* La frase que resume el perfil; se enciende palabra a palabra al hacer scroll. */
export function ProfileStatement() {
  const translation = useTranslation();
  const words = translation.hero.tagline.split(' ');

  return (
    <div className={styles.container}>
      <SectionLight placement={{ shift: '26vw', height: '100%' }} />
      <p data-statement className={styles.statement}>
        {words.map((word, wordIndex) => (
          <span
            key={`${word}-${wordIndex}`}
            className={styles.word}
            style={buildWordStyle(wordIndex, words.length)}
          >
            {`${word} `}
          </span>
        ))}
      </p>
    </div>
  );
}
