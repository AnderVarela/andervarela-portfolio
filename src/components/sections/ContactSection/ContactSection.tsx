import { CodeField } from '@/components/effects/CodeField/CodeField';
import { CodeWord } from '@/components/effects/CodeWord/CodeWord';
import { ContactRow } from '@/components/sections/ContactRow/ContactRow';
import { CopyEmailButton } from '@/components/sections/CopyEmailButton/CopyEmailButton';
import { LocalTime } from '@/components/sections/LocalTime/LocalTime';
import { ButtonVariants } from '@/components/ui/Button/Button.types';
import { ButtonLink } from '@/components/ui/ButtonLink/ButtonLink';
import { Text } from '@/components/ui/Text/Text';
import { TextTypes } from '@/components/ui/Text/Text.types';
import { CONTACT_EMAIL, EXTERNAL_PROFILES } from '@/content/contact';
import { CURRICULUM_FILE_NAME, CURRICULUM_URL } from '@/content/curriculum';
import { buildSectionTitleId, SectionIds } from '@/content/sections';
import { CodeFieldPlacements } from '@/effects/CodeFieldEffect';
import { useTranslation } from '@/i18n/useTranslation';

import { buildTitleStyle } from './ContactSection.helper';
import styles from './ContactSection.module.css';

export function ContactSection() {
  const translation = useTranslation();
  const { title, subtitle, email, downloadCurriculum } = translation.contact;
  const titleId = buildSectionTitleId(SectionIds.Contact);

  return (
    <section
      id={SectionIds.Contact}
      aria-labelledby={titleId}
      data-tone="silver"
      className={styles.contact}
    >
      <CodeField placement={CodeFieldPlacements.Closing} />
      <div data-scroll-anchor className={styles.header}>
        <p data-calm className={styles.sectionName}>
          {translation.sections.contact}
        </p>
        <div data-calm>
          <LocalTime />
        </div>
      </div>
      <h2 id={titleId} aria-label={title} className={styles.title} style={buildTitleStyle(title)}>
        <CodeWord word={title} className={styles.titleWord} />
      </h2>
      <div className={styles.layout}>
        <div data-calm className={styles.invitation}>
          <Text kind={TextTypes.Lead} label={subtitle} />
          <div className={styles.actions}>
            <CopyEmailButton />
            <ButtonLink
              label={downloadCurriculum}
              href={CURRICULUM_URL}
              variant={ButtonVariants.Secondary}
              downloadFileName={CURRICULUM_FILE_NAME}
            />
          </div>
        </div>
        <ul className={styles.rows}>
          <li>
            <ContactRow label={email} href={`mailto:${CONTACT_EMAIL}`} value={CONTACT_EMAIL} />
          </li>
          {EXTERNAL_PROFILES.map((profile) => (
            <li key={profile.name}>
              <ContactRow
                label={profile.name}
                href={profile.url}
                value={profile.userName}
                opensInNewTab
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
