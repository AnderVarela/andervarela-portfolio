import { ProjectDetailDialog } from '@/components/projectDetail/ProjectDetailDialog/ProjectDetailDialog';
import { listProjects } from '@/content/projects';
import { useTranslation } from '@/i18n/useTranslation';
import { useProjectDetailStore } from '@/stores/useProjectDetailStore';

/* La ficha se monta solo mientras hay un proyecto abierto. */
export function ProjectDetail() {
  const translation = useTranslation();
  const openProjectIndex = useProjectDetailStore((state) => state.openProjectIndex);
  if (openProjectIndex === null) return null;

  const projects = listProjects(translation);
  const project = projects[openProjectIndex];
  const nextProject = projects[(openProjectIndex + 1) % projects.length];
  if (!project || !nextProject) return null;

  return (
    <ProjectDetailDialog
      project={project}
      projectIndex={openProjectIndex}
      nextProjectName={nextProject.name}
    />
  );
}
