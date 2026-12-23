import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher/LanguageSwitcher';
import { SectionLink } from '@/components/navigation/SectionLink/SectionLink';
import { IconButton } from '@/components/ui/IconButton/IconButton';
import { IconNames, IconSizes } from '@/components/ui/Icon/Icon.types';
import { PROFILE_NAME } from '@/content/profile';
import { NAVIGATION_SECTIONS, SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';
import { buildSectionHash } from '@/scroll/locationHash.helper';
import { createSectionLinkHandler } from '@/scroll/sectionNavigation';
import { useMobileMenuStore } from '@/stores/useMobileMenuStore';
import { usePreferencesStore } from '@/stores/usePreferencesStore';
import { useScrollStore } from '@/stores/useScrollStore';
import { getThemeToggleLabel } from '@/stores/preferences.helper';
import { joinClassNames } from '@/utils/classNames';

import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const translation = useTranslation();
  const headerTone = useScrollStore((state) => state.headerTone);
  const theme = usePreferencesStore((state) => state.theme);
  const toggleTheme = usePreferencesStore((state) => state.toggleTheme);
  const isMenuOpen = useMobileMenuStore((state) => state.isOpen);
  const openMenu = useMobileMenuStore((state) => state.openMenu);

  return (
    <header className={joinClassNames(styles.header, styles[headerTone])}>
      <a
        href={buildSectionHash(SectionIds.Home)}
        className={styles.brand}
        onClick={createSectionLinkHandler(SectionIds.Home)}
      >
        {PROFILE_NAME}
      </a>
      <nav aria-label={translation.accessibility.sectionsNavigation} className={styles.wideOnly}>
        <ul className={styles.links}>
          {NAVIGATION_SECTIONS.map((section) => (
            <li key={section.id}>
              <SectionLink section={section} className={styles.link} />
            </li>
          ))}
        </ul>
      </nav>
      <div className={joinClassNames(styles.wideOnly, styles.preferences)}>
        <LanguageSwitcher />
        <IconButton
          label={getThemeToggleLabel(theme, translation)}
          iconName={IconNames.Contrast}
          onClick={toggleTheme}
        />
      </div>
      <div className={styles.menuButton}>
        <IconButton
          label={translation.actions.menu}
          iconName={IconNames.Menu}
          iconSize={IconSizes.Large}
          isExpanded={isMenuOpen}
          opensDialog
          onClick={openMenu}
        />
      </div>
    </header>
  );
}
