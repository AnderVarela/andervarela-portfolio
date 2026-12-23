import { create } from 'zustand';

import { SectionIds, type SectionId } from '@/content/sections';

/* Fondo de la cabecera según lo que tiene debajo. */
export const HeaderTones = {
  /* Arriba del todo: transparente sobre la portada. */
  Clear: 'clear',
  /* Sobre los fondos plateados de la portada y del cierre. */
  Silver: 'silver',
  /* Sobre el resto de la página. */
  Page: 'page',
} as const;

export type HeaderTone = (typeof HeaderTones)[keyof typeof HeaderTones];

export interface ScrollSnapshot {
  activeSectionId: SectionId;
  activeProjectGroupIndex: number;
  headerTone: HeaderTone;
}

interface ScrollState extends ScrollSnapshot {
  updateScroll: (snapshot: ScrollSnapshot) => void;
}

export const useScrollStore = create<ScrollState>((set) => ({
  activeSectionId: SectionIds.Home,
  activeProjectGroupIndex: 0,
  headerTone: HeaderTones.Clear,
  updateScroll: (snapshot) => {
    set(snapshot);
  },
}));
