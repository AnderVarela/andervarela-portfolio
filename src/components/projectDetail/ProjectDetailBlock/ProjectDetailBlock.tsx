import type { ReactNode } from 'react';

import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';

import styles from './ProjectDetailBlock.module.css';

interface ProjectDetailBlockProps {
  title: string;
  children: ReactNode;
}

export function ProjectDetailBlock({ title, children }: ProjectDetailBlockProps) {
  return (
    <div className={styles.block}>
      <Heading kind={HeadingTypes.Group} level={HeadingLevels.Subsection} label={title} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
