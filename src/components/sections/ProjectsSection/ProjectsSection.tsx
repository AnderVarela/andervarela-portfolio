import { SplitSection } from '@/components/layout/SplitSection/SplitSection';
import { ProjectGroupIndex } from '@/components/sections/ProjectGroupIndex/ProjectGroupIndex';
import { ProjectGroupPanel } from '@/components/sections/ProjectGroupPanel/ProjectGroupPanel';
import { listProjectGroups, PROJECT_COUNT } from '@/content/projects';
import { SectionIds } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './ProjectsSection.module.css';

export function ProjectsSection() {
  const translation = useTranslation();
  const groups = listProjectGroups(translation);

  return (
    <SplitSection
      id={SectionIds.Projects}
      title={translation.sections.projects}
      note={`${PROJECT_COUNT} ${translation.projects.countLabel}`}
      light={{ shift: '-28vw', height: '1500px' }}
      index={<ProjectGroupIndex groups={groups} />}
    >
      <div className={styles.groups}>
        {groups.map((group) => (
          <ProjectGroupPanel key={group.id} group={group} />
        ))}
      </div>
    </SplitSection>
  );
}
