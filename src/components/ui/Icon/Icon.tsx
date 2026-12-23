import { joinClassNames } from '@/utils/classNames';

import { getIconDrawing } from './Icon.helper';
import styles from './Icon.module.css';
import { IconSizes, type IconName, type IconSize } from './Icon.types';

interface IconProps {
  name: IconName;
  size?: IconSize;
}

export function Icon({ name, size = IconSizes.Medium }: IconProps) {
  const { strokePath, fillPath } = getIconDrawing(name);

  return (
    <svg
      className={joinClassNames(styles.icon, styles[size])}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {strokePath && <path d={strokePath} stroke="currentColor" />}
      {fillPath && <path d={fillPath} fill="currentColor" />}
    </svg>
  );
}
