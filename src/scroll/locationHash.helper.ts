import { isSectionId, SectionIds, type SectionId } from '@/content/sections';

export interface DeepLink {
  sectionId: SectionId | null;
  projectId: string | null;
}

const HASH_PREFIX = '#';
const HASH_SEGMENT_SEPARATOR = '/';

/* Secciones que cambiaron de nombre o se fundieron en otra: sus enlaces antiguos siguen llevando a algún sitio. */
const RENAMED_SECTION_IDS: Readonly<Record<string, SectionId>> = {
  formacion: SectionIds.Education,
  skills: SectionIds.About,
};

function resolveSectionId(candidate: string): SectionId | null {
  if (isSectionId(candidate)) return candidate;
  return RENAMED_SECTION_IDS[candidate] ?? null;
}

/* Formatos admitidos: "#proyectos" y "#proyectos/requify". */
export function parseDeepLink(hash: string): DeepLink {
  const [sectionSegment = '', projectSegment] = hash
    .replace(HASH_PREFIX, '')
    .split(HASH_SEGMENT_SEPARATOR);

  return {
    sectionId: resolveSectionId(sectionSegment),
    projectId: projectSegment ?? null,
  };
}

export function buildSectionHash(sectionId: SectionId): string {
  return `${HASH_PREFIX}${sectionId}`;
}

export function buildProjectHash(projectId: string): string {
  return `${buildSectionHash(SectionIds.Projects)}${HASH_SEGMENT_SEPARATOR}${projectId}`;
}

/* Añade una entrada al historial, para que el botón Atrás deshaga el paso. */
export function pushLocationHash(hash: string): void {
  try {
    window.history.pushState(null, '', hash);
  } catch {
    // En contextos sin historial (previsualizaciones) la URL simplemente no se actualiza.
  }
}

export function replaceLocationHash(hash: string): void {
  try {
    window.history.replaceState(null, '', hash);
  } catch {
    // En contextos sin historial (previsualizaciones) la URL simplemente no se actualiza.
  }
}
