import { PROFILE_NAME } from '@/content/profile';
import { SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';
import { buildSectionHash } from '@/scroll/locationHash.helper';
import { createSectionLinkHandler } from '@/scroll/sectionNavigation';

import styles from './PageFooter.module.css';

const CURRENT_YEAR = new Date().getFullYear();

export function PageFooter() {
  const translation = useTranslation();

  return (
    <footer data-tone="silver" className={styles.footer}>
      <span className={styles.copyright}>
        © {CURRENT_YEAR} {PROFILE_NAME}
      </span>
      <a
        href={buildSectionHash(SectionIds.Home)}
        className={styles.backToTop}
        onClick={createSectionLinkHandler(SectionIds.Home)}
      >
        {translation.actions.backToTop}
      </a>
    </footer>
  );
}
