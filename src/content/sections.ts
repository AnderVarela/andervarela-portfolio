import type { Translation } from '@/i18n/translations/es';

export const SectionIds = {
  Home: 'inicio',
  Awards: 'logros',
  Projects: 'proyectos',
  Experience: 'experiencia',
  Education: 'estudios',
  About: 'sobre-mi',
  Contact: 'contacto',
} as const;

export type SectionId = (typeof SectionIds)[keyof typeof SectionIds];

export interface SectionDefinition {
  id: SectionId;
  nameKey: keyof Translation['sections'];
}

export const SECTIONS: readonly SectionDefinition[] = [
  { id: SectionIds.Home, nameKey: 'home' },
  { id: SectionIds.Awards, nameKey: 'awards' },
  { id: SectionIds.Projects, nameKey: 'projects' },
  { id: SectionIds.Experience, nameKey: 'experience' },
  { id: SectionIds.Education, nameKey: 'education' },
  { id: SectionIds.About, nameKey: 'about' },
  { id: SectionIds.Contact, nameKey: 'contact' },
];

/* Al inicio se vuelve con el nombre de la cabecera, así que no ocupa sitio en el menú. */
export const NAVIGATION_SECTIONS = SECTIONS.filter((section) => section.id !== SectionIds.Home);

export function isSectionId(candidate: string): candidate is SectionId {
  return SECTIONS.some((section) => section.id === candidate);
}

/* Id del titular de una sección: con él la región se anuncia por su nombre. */
export function buildSectionTitleId(sectionId: SectionId): string {
  return `${sectionId}-title`;
}
