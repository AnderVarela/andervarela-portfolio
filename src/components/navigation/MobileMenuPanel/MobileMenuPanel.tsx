import { useRef } from 'react';

import {
  useDialogFocus,
  useDialogKeyboard,
  usePageScrollLock,
} from '@/accessibility/dialogBehaviours';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher/LanguageSwitcher';
import { SectionLink } from '@/components/navigation/SectionLink/SectionLink';
import { Button } from '@/components/ui/Button/Button';
import { ButtonVariants } from '@/components/ui/Button/Button.types';
import { IconButton } from '@/components/ui/IconButton/IconButton';
import { IconNames } from '@/components/ui/Icon/Icon.types';
import { NAVIGATION_SECTIONS } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';
import { getThemeToggleLabel } from '@/stores/preferences.helper';
import { useMobileMenuStore } from '@/stores/useMobileMenuStore';
import { usePreferencesStore } from '@/stores/usePreferencesStore';

import { useCloseMenuOnWideScreens } from './MobileMenuPanel.helper';
import styles from './MobileMenuPanel.module.css';

/* Mismas opciones que la cabecera ancha, con el foco retenido dentro. */
export function MobileMenuPanel() {
  const translation = useTranslation();
  const panelReference = useRef<HTMLDivElement>(null);
  const closeButtonReference = useRef<HTMLButtonElement>(null);
  const closeMenu = useMobileMenuStore((state) => state.closeMenu);
  const theme = usePreferencesStore((state) => state.theme);
  const toggleTheme = usePreferencesStore((state) => state.toggleTheme);

  useDialogKeyboard(panelReference, closeMenu);
  useDialogFocus(closeButtonReference);
  usePageScrollLock();
  useCloseMenuOnWideScreens();

  return (
    <div
      ref={panelReference}
      role="dialog"
      aria-modal="true"
      aria-label={translation.actions.menu}
      className={styles.menu}
    >
      <div className={styles.topBar}>
        <IconButton
          ref={closeButtonReference}
          label={translation.actions.close}
          iconName={IconNames.Close}
          onClick={closeMenu}
        />
      </div>
      <nav aria-label={translation.accessibility.sectionsNavigation}>
        <ul className={styles.links}>
          {NAVIGATION_SECTIONS.map((section) => (
            <li key={section.id}>
              <SectionLink section={section} className={styles.link} onNavigate={closeMenu} />
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.footer}>
        <LanguageSwitcher />
        <Button
          label={getThemeToggleLabel(theme, translation)}
          variant={ButtonVariants.Secondary}
          onClick={toggleTheme}
        />
      </div>
    </div>
  );
}
