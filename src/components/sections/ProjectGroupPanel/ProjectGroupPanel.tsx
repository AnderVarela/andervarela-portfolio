import { ProjectCard } from '@/components/sections/ProjectCard/ProjectCard';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import type { ProjectGroup } from '@/content/projects';

import { isFeaturedProject } from './ProjectGroupPanel.helper';
import styles from './ProjectGroupPanel.module.css';

interface ProjectGroupPanelProps {
  group: ProjectGroup;
}

export function ProjectGroupPanel({ group }: ProjectGroupPanelProps) {
  return (
    <div id={group.id} data-project-group className={styles.panel}>
      <div className={styles.header}>
        <Heading
          kind={HeadingTypes.Group}
          level={HeadingLevels.Subsection}
          label={group.name}
          isDecoded
        />
        <Text kind={TextTypes.Code} label={group.context} tone={TextTones.Muted} />
      </div>
      <div className={styles.projects}>
        {group.projects.map((project, projectIndex) => (
          <ProjectCard
            key={project.id}
            project={project}
            isFeatured={isFeaturedProject(projectIndex, group.projects.length)}
          />
        ))}
      </div>
    </div>
  );
}
