import { SplitSection } from '@/components/layout/SplitSection/SplitSection';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { listDegrees } from '@/content/education';
import { SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './EducationSection.module.css';

export function EducationSection() {
  const translation = useTranslation();

  return (
    <SplitSection
      id={SectionIds.Education}
      title={translation.sections.education}
      note={translation.education.period}
      light={{ shift: '-26vw', height: '170%', top: '-35%' }}
    >
      <ul>
        {listDegrees(translation).map((degree) => (
          <li key={degree.title} className={styles.degree}>
            <Text kind={TextTypes.Code} label={degree.period} tone={TextTones.Muted} />
            <div className={styles.details}>
              <Heading
                kind={HeadingTypes.Group}
                level={HeadingLevels.Subsection}
                label={degree.title}
              />
              <Text kind={TextTypes.P} label={degree.institution} tone={TextTones.Muted} />
              {degree.distinction && <Text kind={TextTypes.Emphasis} label={degree.distinction} />}
            </div>
          </li>
        ))}
      </ul>
    </SplitSection>
  );
}
