import type { Ref } from 'react';

import { ButtonLink } from '@/components/ui/ButtonLink/ButtonLink';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import type { Project } from '@/content/projects';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './ProjectDetailHeader.module.css';

interface ProjectDetailHeaderProps {
  project: Project;
  titleId: string;
  titleReference: Ref<HTMLHeadingElement>;
}

export function ProjectDetailHeader({
  project,
  titleId,
  titleReference,
}: ProjectDetailHeaderProps) {
  const { projectDetail } = useTranslation();

  return (
    <header>
      <Text kind={TextTypes.Code} label={project.type} tone={TextTones.Muted} />
      <div className={styles.title}>
        <Heading
          ref={titleReference}
          kind={HeadingTypes.Detail}
          level={HeadingLevels.Section}
          id={titleId}
          label={project.name}
          isFocusTarget
        />
      </div>
      <div className={styles.summary}>
        <Text kind={TextTypes.Intro} label={project.summary} />
        <div className={styles.facts}>
          {project.awardBadge && (
            <Text kind={TextTypes.Emphasis} label={project.awardBadge} tone={TextTones.Accent} />
          )}
          {project.isPrivate && (
            <Text kind={TextTypes.P} label={projectDetail.privateNote} tone={TextTones.Muted} />
          )}
          {project.links.map((link) => (
            <ButtonLink
              key={link.kind}
              label={projectDetail.links[link.kind]}
              href={link.url}
              opensInNewTab
            />
          ))}
        </div>
      </div>
    </header>
  );
}
