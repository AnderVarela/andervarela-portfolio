import { CodeField } from '@/components/effects/CodeField/CodeField';
import { CodePortrait } from '@/components/effects/CodePortrait/CodePortrait';
import { CodeWord } from '@/components/effects/CodeWord/CodeWord';
import { ButtonLink } from '@/components/ui/ButtonLink/ButtonLink';
import { ButtonVariants } from '@/components/ui/Button/Button.types';
import { PROFILE_FIRST_NAME, PROFILE_LAST_NAME, PROFILE_NAME } from '@/content/profile';
import { buildSectionTitleId, SectionIds } from '@/content/sections';
import { CodeFieldPlacements } from '@/effects/CodeFieldEffect';
import { useTranslation } from '@/i18n/useTranslation';
import { buildSectionHash } from '@/scroll/locationHash.helper';
import { createSectionLinkHandler } from '@/scroll/sectionNavigation';
import { joinClassNames } from '@/utils/classNames';

import styles from './HeroSection.module.css';

export function HeroSection() {
  const translation = useTranslation();
  const titleId = buildSectionTitleId(SectionIds.Home);

  return (
    <section
      id={SectionIds.Home}
      aria-labelledby={titleId}
      data-tone="silver"
      className={styles.hero}
    >
      <CodeField placement={CodeFieldPlacements.Opening} />
      <h1 id={titleId} aria-label={PROFILE_NAME} className={styles.name}>
        <CodeWord word={PROFILE_FIRST_NAME} className={styles.firstName} followsScroll />{' '}
        <CodeWord word={PROFILE_LAST_NAME} className={styles.lastName} followsScroll fillsFromEnd />
      </h1>
      <div className={styles.portrait}>
        <CodePortrait description={translation.about.portraitDescription} isHeroPortrait />
      </div>
      <div className={joinClassNames(styles.details, styles.introduction)}>
        <p data-calm className={styles.role}>
          {translation.hero.role}
        </p>
        <p data-calm className={styles.lead}>
          {translation.hero.lead}
        </p>
      </div>
      <div className={joinClassNames(styles.details, styles.actions)}>
        <div data-calm className={styles.actionList}>
          <ButtonLink
            label={translation.hero.seeProjects}
            href={buildSectionHash(SectionIds.Projects)}
            onClick={createSectionLinkHandler(SectionIds.Projects)}
          />
          <ButtonLink
            label={translation.hero.writeToMe}
            href={buildSectionHash(SectionIds.Contact)}
            variant={ButtonVariants.Secondary}
            onClick={createSectionLinkHandler(SectionIds.Contact)}
          />
        </div>
      </div>
    </section>
  );
}
