import { joinClassNames } from '@/utils/classNames';

import styles from './Text.module.css';
import { TextTones, type TextTone, type TextType } from './Text.types';

interface TextProps {
  kind: TextType;
  label: string;
  tone?: TextTone;
  /* Para padres que solo admiten contenido en línea, como un botón o un enlace. */
  isInline?: boolean;
}

export function Text({ kind, label, tone = TextTones.Default, isInline = false }: TextProps) {
  const Element = isInline ? 'span' : 'p';

  return (
    <Element className={joinClassNames(styles.text, styles[kind], styles[tone])}>{label}</Element>
  );
}
