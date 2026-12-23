import { SplitSection } from '@/components/layout/SplitSection/SplitSection';
import { MilestoneCard } from '@/components/sections/MilestoneCard/MilestoneCard';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { CURRENT_COMPANY, describeTenure, listExperienceMilestones } from '@/content/experience';
import { PROFILE_CITY } from '@/content/profile';
import { SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './ExperienceSection.module.css';

export function ExperienceSection() {
  const translation = useTranslation();
  const { period, position, detailedPeriod } = translation.experience;

  return (
    <SplitSection
      id={SectionIds.Experience}
      title={translation.sections.experience}
      note={period}
      light={{ shift: '24vw', height: '1400px' }}
    >
      <div className={styles.job}>
        <Heading
          kind={HeadingTypes.Company}
          level={HeadingLevels.Subsection}
          label={CURRENT_COMPANY}
          isDecoded
        />
        <div>
          <Text kind={TextTypes.P} label={position} />
          <Text kind={TextTypes.P} label={PROFILE_CITY} tone={TextTones.Muted} />
        </div>
        <div className={styles.dates}>
          <Text kind={TextTypes.Code} label={detailedPeriod} tone={TextTones.Muted} />
          <Text
            kind={TextTypes.Code}
            label={describeTenure(new Date(), translation)}
            tone={TextTones.Muted}
          />
        </div>
      </div>
      <ul className={styles.milestones}>
        {listExperienceMilestones(translation).map((milestone) => (
          <li key={milestone.id}>
            <MilestoneCard milestone={milestone} />
          </li>
        ))}
      </ul>
    </SplitSection>
  );
}
