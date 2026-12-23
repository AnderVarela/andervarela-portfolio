import { CodeVeil } from '@/components/effects/CodeVeil/CodeVeil';
import { ProjectVideo } from '@/components/sections/ProjectVideo/ProjectVideo';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Icon } from '@/components/ui/Icon/Icon';
import { IconNames } from '@/components/ui/Icon/Icon.types';
import { TagList } from '@/components/ui/TagList/TagList';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import type { Project } from '@/content/projects';
import { useTranslation } from '@/i18n/useTranslation';
import { openProjectDetail } from '@/stores/projectDetail.helper';
import { joinClassNames } from '@/utils/classNames';

import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  /* Ocupa todo el ancho, con la imagen al lado del texto. */
  isFeatured: boolean;
}

export function ProjectCard({ project, isFeatured }: ProjectCardProps) {
  const translation = useTranslation();
  const { coverMedia } = project;

  return (
    <article className={joinClassNames(styles.card, isFeatured && styles.featured)}>
      {/* De este recuadro nace la ficha del proyecto, y a él vuelve al cerrarse. */}
      <div data-project-cover={project.id} className={styles.cover}>
        {coverMedia.videoUrl ? (
          <ProjectVideo
            videoUrl={coverMedia.videoUrl}
            posterUrl={coverMedia.imageUrl}
            description={coverMedia.description}
          />
        ) : (
          <img
            src={coverMedia.imageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className={styles.image}
          />
        )}
        <CodeVeil />
      </div>
      <div className={styles.details}>
        <Heading
          kind={isFeatured ? HeadingTypes.FeaturedCard : HeadingTypes.Card}
          level={HeadingLevels.Item}
          label={project.shortName}
        />
        {project.awardBadge && (
          <Text kind={TextTypes.Emphasis} label={project.awardBadge} tone={TextTones.Accent} />
        )}
        <Text kind={TextTypes.P} label={project.summary} />
        <Text kind={TextTypes.Code} label={project.type} tone={TextTones.Muted} />
        <TagList labels={project.technologies} />
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`${translation.projects.seeProject}: ${project.name}`}
          className={styles.openButton}
          onClick={() => openProjectDetail(project.id)}
        >
          {translation.projects.seeProject}
          <Icon name={IconNames.ArrowRight} />
        </button>
      </div>
    </article>
  );
}
