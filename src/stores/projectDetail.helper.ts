import { findProjectIndex } from '@/content/projects';
import { buildProjectHash, pushLocationHash } from '@/scroll/locationHash.helper';

import { useProjectDetailStore } from './useProjectDetailStore';

/* Abre la ficha como un paso más del historial: el botón Atrás la cierra. */
export function openProjectDetail(projectId: string): void {
  const projectIndex = findProjectIndex(projectId);
  if (projectIndex === -1) return;

  useProjectDetailStore.getState().openProject(projectIndex);
  pushLocationHash(buildProjectHash(projectId));
}
