import type { MouseEventHandler, Ref } from 'react';

import { Icon } from '@/components/ui/Icon/Icon';
import type { IconName, IconSize } from '@/components/ui/Icon/Icon.types';

import styles from './IconButton.module.css';

interface IconButtonProps {
  label: string;
  iconName: IconName;
  onClick: MouseEventHandler<HTMLButtonElement>;
  iconSize?: IconSize;
  isExpanded?: boolean;
  opensDialog?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export function IconButton({
  label,
  iconName,
  onClick,
  iconSize,
  isExpanded,
  opensDialog = false,
  ref,
}: IconButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      title={label}
      aria-label={label}
      aria-expanded={isExpanded}
      aria-haspopup={opensDialog ? 'dialog' : undefined}
      className={styles.iconButton}
      onClick={onClick}
    >
      <Icon name={iconName} size={iconSize} />
    </button>
  );
}
