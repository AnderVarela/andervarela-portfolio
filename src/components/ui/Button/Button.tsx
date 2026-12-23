import type { MouseEventHandler } from 'react';

import { joinClassNames } from '@/utils/classNames';

import styles from './Button.module.css';
import { ButtonVariants, type ButtonVariant } from './Button.types';

interface ButtonProps {
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  variant?: ButtonVariant;
}

export function Button({ label, onClick, variant = ButtonVariants.Primary }: ButtonProps) {
  return (
    <button
      type="button"
      className={joinClassNames(styles.button, styles[variant])}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
