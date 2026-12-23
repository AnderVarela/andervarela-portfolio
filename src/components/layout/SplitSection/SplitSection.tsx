import type { ReactNode } from 'react';

import { SectionLight } from '@/components/layout/SectionLight/SectionLight';
import type { SectionLightPlacement } from '@/components/layout/SectionLight/SectionLight.types';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { buildSectionTitleId, type SectionId } from '@/content/sections';

import styles from './SplitSection.module.css';

interface SplitSectionProps {
  id: SectionId;
  title: string;
  note: string;
  light: SectionLightPlacement;
  /* Índice de la sección; solo cabe en pantallas anchas. */
  index?: ReactNode;
  children: ReactNode;
}

/* Sección en dos columnas: el título se queda fijo a un lado mientras pasa el contenido. */
export function SplitSection({ id, title, note, light, index, children }: SplitSectionProps) {
  const titleId = buildSectionTitleId(id);

  return (
    <section id={id} aria-labelledby={titleId} className={styles.section}>
      <SectionLight placement={light} />
      <div className={styles.header}>
        <Heading
          kind={HeadingTypes.Section}
          level={HeadingLevels.Section}
          id={titleId}
          label={title}
          isDecoded
        />
        <div className={styles.note}>
          <Text kind={TextTypes.Code} label={note} tone={TextTones.Muted} />
        </div>
        {index && <div className={styles.index}>{index}</div>}
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
