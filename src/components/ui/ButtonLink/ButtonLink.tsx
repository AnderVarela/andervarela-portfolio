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
  /* Con nombre de fichero, el enlace descarga en lugar de navegar. */
  downloadFileName?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

/* Enlace con aspecto de botón. */
export function ButtonLink({
  label,
  href,
  variant = ButtonVariants.Primary,
  opensInNewTab = false,
  downloadFileName,
  onClick,
}: ButtonLinkProps) {
  const translation = useTranslation();

  return (
    <a
      href={href}
      download={downloadFileName}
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
