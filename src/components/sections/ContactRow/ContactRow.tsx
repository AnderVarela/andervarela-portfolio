import { Icon } from '@/components/ui/Icon/Icon';
import { IconNames, IconSizes } from '@/components/ui/Icon/Icon.types';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden/VisuallyHidden';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './ContactRow.module.css';

interface ContactRowProps {
  label: string;
  href: string;
  value: string;
  opensInNewTab?: boolean;
}

export function ContactRow({ label, href, value, opensInNewTab = false }: ContactRowProps) {
  const translation = useTranslation();

  return (
    <a
      href={href}
      className={styles.row}
      target={opensInNewTab ? '_blank' : undefined}
      rel={opensInNewTab ? 'noopener noreferrer' : undefined}
    >
      <span data-calm className={styles.label}>
        {label}
      </span>{' '}
      <span data-calm className={styles.value}>
        {value}
      </span>
      {opensInNewTab && <VisuallyHidden label={` (${translation.accessibility.opensInNewTab})`} />}
      <Icon name={IconNames.ArrowUpRight} size={IconSizes.Large} />
    </a>
  );
}
