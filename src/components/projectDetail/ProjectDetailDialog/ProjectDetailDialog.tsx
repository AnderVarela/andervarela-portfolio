import { useRef } from 'react';

import {
  useDialogFocus,
  useDialogKeyboard,
  usePageScrollLock,
} from '@/accessibility/dialogBehaviours';
import { NextProjectButton } from '@/components/projectDetail/NextProjectButton/NextProjectButton';
import { ProjectDetailBlock } from '@/components/projectDetail/ProjectDetailBlock/ProjectDetailBlock';
import { ProjectDetailHeader } from '@/components/projectDetail/ProjectDetailHeader/ProjectDetailHeader';
import { ProjectFigure } from '@/components/projectDetail/ProjectFigure/ProjectFigure';
import { Icon } from '@/components/ui/Icon/Icon';
import { IconNames } from '@/components/ui/Icon/Icon.types';
import { TagList } from '@/components/ui/TagList/TagList';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { PROJECT_COUNT, type Project } from '@/content/projects';
import { useTranslation } from '@/i18n/useTranslation';

import {
  OPENING_ANIMATION_MILLISECONDS,
  useAdjacentProjectKeys,
  useProjectChange,
  useProjectDetailTransition,
  useProjectLocationHash,
} from './ProjectDetailDialog.helper';
import styles from './ProjectDetailDialog.module.css';

const DETAIL_TITLE_ID = 'project-detail-title';

interface ProjectDetailDialogProps {
  project: Project;
  projectIndex: number;
  nextProjectName: string;
}

/* Ficha a pantalla completa: problema, qué se hizo, resultado y capturas de un proyecto. */
export function ProjectDetailDialog({
  project,
  projectIndex,
  nextProjectName,
}: ProjectDetailDialogProps) {
  const translation = useTranslation();
  const { projectDetail } = translation;
  const panelReference = useRef<HTMLDivElement>(null);
  const contentReference = useRef<HTMLElement>(null);
  const titleReference = useRef<HTMLHeadingElement>(null);
  const closeButtonReference = useRef<HTMLButtonElement>(null);
  const requestClose = useProjectDetailTransition(panelReference, project.id);

  useProjectChange(panelReference, contentReference, titleReference, project.id);
  useDialogKeyboard(panelReference, requestClose);
  useDialogFocus(closeButtonReference, OPENING_ANIMATION_MILLISECONDS);
  useAdjacentProjectKeys();
  usePageScrollLock();
  useProjectLocationHash(project.id);

  return (
    <div
      ref={panelReference}
      role="dialog"
      aria-modal="true"
      aria-labelledby={DETAIL_TITLE_ID}
      className={styles.panel}
    >
      <div className={styles.toolbar}>
        <button
          ref={closeButtonReference}
          type="button"
          className={styles.closeButton}
          onClick={requestClose}
        >
          <Icon name={IconNames.ArrowLeft} />
          {projectDetail.backToProjects}
        </button>
        <Text
          kind={TextTypes.Code}
          label={`${projectIndex + 1} / ${PROJECT_COUNT}`}
          tone={TextTones.Muted}
        />
      </div>
      <article ref={contentReference} className={styles.content}>
        <ProjectDetailHeader
          project={project}
          titleId={DETAIL_TITLE_ID}
          titleReference={titleReference}
        />
        <div className={styles.mainFigure}>
          <ProjectFigure media={project.mainMedia} hasNaturalHeight />
        </div>
        <ProjectDetailBlock title={projectDetail.problem}>
          <Text kind={TextTypes.Lead} label={project.problem} />
        </ProjectDetailBlock>
        <ProjectDetailBlock
          title={project.isTeamwork ? projectDetail.teamContribution : projectDetail.contribution}
        >
          <Text kind={TextTypes.Lead} label={project.contribution} />
        </ProjectDetailBlock>
        <ProjectDetailBlock title={projectDetail.outcome}>
          <Text kind={TextTypes.Outcome} label={project.outcome} />
        </ProjectDetailBlock>
        <ProjectDetailBlock title={projectDetail.technologies}>
          <TagList labels={project.technologies} />
        </ProjectDetailBlock>
        <div className={styles.gallery}>
          {project.gallery.map((media) => (
            <ProjectFigure key={media.imageUrl} media={media} />
          ))}
        </div>
        <NextProjectButton projectName={nextProjectName} />
      </article>
    </div>
  );
}
