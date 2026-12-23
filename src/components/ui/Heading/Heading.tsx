import type { Ref } from 'react';

import { DecodedText } from '@/components/ui/DecodedText/DecodedText';
import { joinClassNames } from '@/utils/classNames';

import styles from './Heading.module.css';
import type { HeadingLevel, HeadingType } from './Heading.types';

interface HeadingProps {
  kind: HeadingType;
  label: string;
  level: HeadingLevel;
  id?: string;
  /* El texto se descifra la primera vez que se ve. */
  isDecoded?: boolean;
  /* Puede recibir el foco por código, aunque no con el tabulador. */
  isFocusTarget?: boolean;
  ref?: Ref<HTMLHeadingElement>;
}

export function Heading({
  kind,
  label,
  level,
  id,
  isDecoded = false,
  isFocusTarget = false,
  ref,
}: HeadingProps) {
  const Element = `h${level}` as const;

  return (
    <Element
      ref={ref}
      id={id}
      tabIndex={isFocusTarget ? -1 : undefined}
      aria-label={isDecoded ? label : undefined}
      className={joinClassNames(styles.heading, styles[kind])}
    >
      {isDecoded ? <DecodedText key={label} label={label} /> : label}
    </Element>
  );
}
