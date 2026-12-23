import type { ProjectGroup } from '@/content/projects';
import { SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';
import { createProjectGroupLinkHandler } from '@/scroll/sectionNavigation';
import { useScrollStore } from '@/stores/useScrollStore';

import styles from './ProjectGroupIndex.module.css';

interface ProjectGroupIndexProps {
  groups: readonly ProjectGroup[];
}

/* Índice de los grupos de proyectos; marca el que se está viendo. */
export function ProjectGroupIndex({ groups }: ProjectGroupIndexProps) {
  const translation = useTranslation();
  const activeGroupIndex = useScrollStore((state) =>
    state.activeSectionId === SectionIds.Projects ? state.activeProjectGroupIndex : null,
  );

  return (
    <nav aria-label={translation.sections.projects}>
      <ul className={styles.index}>
        {groups.map((group, groupIndex) => (
          <li key={group.id}>
            <a
              href={`#${group.id}`}
              aria-current={groupIndex === activeGroupIndex ? 'true' : undefined}
              className={styles.link}
              onClick={createProjectGroupLinkHandler(group.id)}
            >
              <span className={styles.name}>{group.name}</span>
              <span className={styles.count}>{group.projects.length}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
