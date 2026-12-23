import { LanguageOption } from '@/components/navigation/LanguageOption/LanguageOption';
import { SUPPORTED_LANGUAGES } from '@/i18n/languages';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './LanguageSwitcher.module.css';

export function LanguageSwitcher() {
  const translation = useTranslation();

  return (
    <div
      role="group"
      aria-label={translation.accessibility.languageSelector}
      className={styles.switcher}
    >
      {SUPPORTED_LANGUAGES.map((language) => (
        <LanguageOption key={language} language={language} />
      ))}
    </div>
  );
}
