import { SplitSection } from '@/components/layout/SplitSection/SplitSection';
import { listAwards } from '@/content/awards';
import { SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './AwardsSection.module.css';

export function AwardsSection() {
  const translation = useTranslation();

  return (
    <SplitSection
      id={SectionIds.Awards}
      title={translation.sections.awards}
      note={translation.awards.summary}
      light={{ shift: '-22vw', height: '150%', top: '-25%' }}
    >
      <ul className={styles.awards}>
        {listAwards(translation).map((award) => (
          <li key={award.description} className={styles.award}>
            <span className={styles.figure}>{award.figure}</span>{' '}
            <span className={styles.description}>{award.description}</span>
          </li>
        ))}
      </ul>
    </SplitSection>
  );
}
