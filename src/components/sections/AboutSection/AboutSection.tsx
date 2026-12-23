import { CodePortrait } from '@/components/effects/CodePortrait/CodePortrait';
import { SectionLight } from '@/components/layout/SectionLight/SectionLight';
import { WorkingPrincipleList } from '@/components/sections/WorkingPrincipleList/WorkingPrincipleList';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { PROFILE_CITY } from '@/content/profile';
import { buildSectionTitleId, SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './AboutSection.module.css';

export function AboutSection() {
  const translation = useTranslation();
  const { about, sections } = translation;
  const titleId = buildSectionTitleId(SectionIds.About);

  return (
    <section id={SectionIds.About} aria-labelledby={titleId} className={styles.section}>
      <SectionLight placement={{ shift: '27vw', height: '100%' }} />
      <div className={styles.header}>
        <Heading
          kind={HeadingTypes.Section}
          level={HeadingLevels.Section}
          id={titleId}
          label={sections.about}
        />
        <Text kind={TextTypes.Code} label={PROFILE_CITY} tone={TextTones.Muted} />
      </div>
      <div className={styles.layout}>
        <div className={styles.claim}>
          <Heading
            kind={HeadingTypes.Statement}
            level={HeadingLevels.Subsection}
            label={about.claim}
          />
        </div>
        <div className={styles.portraitColumn}>
          <div className={styles.portrait}>
            <CodePortrait description={about.portraitDescription} />
          </div>
        </div>
        <div className={styles.content}>
          <div className={styles.introduction}>
            <Text kind={TextTypes.Lead} label={about.lead} />
            <Text kind={TextTypes.P} label={about.body} tone={TextTones.Muted} />
          </div>
          <dl className={styles.facts}>
            <div>
              <dt className={styles.factName}>{about.shippedProductsLabel}</dt>
              <dd>{about.shippedProducts}</dd>
            </div>
            <div>
              <dt className={styles.factName}>{about.spokenLanguagesLabel}</dt>
              <dd>{about.spokenLanguages}</dd>
            </div>
          </dl>
          <WorkingPrincipleList />
        </div>
      </div>
    </section>
  );
}
