import { create } from 'zustand';

import { PROJECT_COUNT } from '@/content/projects';

interface ProjectDetailState {
  openProjectIndex: number | null;
  openProject: (projectIndex: number) => void;
  showAdjacentProject: (step: number) => void;
  closeProject: () => void;
}

export const useProjectDetailStore = create<ProjectDetailState>((set, get) => ({
  openProjectIndex: null,
  openProject: (projectIndex) => {
    set({ openProjectIndex: projectIndex });
  },
  showAdjacentProject: (step) => {
    const { openProjectIndex } = get();
    if (openProjectIndex === null) return;

    set({ openProjectIndex: (openProjectIndex + step + PROJECT_COUNT) % PROJECT_COUNT });
  },
  closeProject: () => {
    set({ openProjectIndex: null });
  },
}));
