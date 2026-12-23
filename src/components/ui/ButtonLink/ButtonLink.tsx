import type { MouseEventHandler } from 'react';

import styles from '@/components/ui/Button/Button.module.css';
import { ButtonVariants, type ButtonVariant } from '@/components/ui/Button/Button.types';
import { VisuallyHidden } from '@/components/ui/VisuallyHidden/VisuallyHidden';
import { useTranslation } from '@/i18n/useTranslation';
import { joinClassNames } from '@/utils/classNames';

interface ButtonLinkProps {
  label: string;
  href: string;
  variant?: ButtonVariant;
  opensInNewTab?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/* Enlace con aspecto de botón. */
export function ButtonLink({
  label,
  href,
  variant = ButtonVariants.Primary,
  opensInNewTab = false,
  onClick,
}: ButtonLinkProps) {
  const translation = useTranslation();

  return (
    <a
      href={href}
      onClick={onClick}
      target={opensInNewTab ? '_blank' : undefined}
      rel={opensInNewTab ? 'noopener noreferrer' : undefined}
      className={joinClassNames(styles.button, styles[variant])}
    >
      {label}
      {opensInNewTab && <VisuallyHidden label={` (${translation.accessibility.opensInNewTab})`} />}
    </a>
  );
}
