import hackspainEpisodeDashboardUrl from '@/assets/projects/hackspain/episode-dashboard.jpg';
import hackspainSimulationCellPosterUrl from '@/assets/projects/hackspain/simulation-cell-poster.webp';
import hackspainSimulationCellVideoUrl from '@/assets/projects/hackspain/simulation-cell.mp4';
import hackspainControlPanelUrl from '@/assets/projects/hackspain/simulation-control-panel.jpg';
import hackspainSimulatorDeskUrl from '@/assets/projects/hackspain/simulator-desk.webp';
import hackspainTeamUrl from '@/assets/projects/hackspain/team.webp';
import hackudcChatAnswerUrl from '@/assets/projects/hackudc/chat-answer.jpg';
import hackudcNewChatUrl from '@/assets/projects/hackudc/new-chat.jpg';
import hackudcTeamUrl from '@/assets/projects/hackudc/team.webp';
import requifyActiveRuleUrl from '@/assets/projects/requify/active-rule.jpg';
import requifyControlPanelUrl from '@/assets/projects/requify/control-panel.jpg';
import requifyNewRuleUrl from '@/assets/projects/requify/new-rule.jpg';
import catalogueCategoriesUrl from '@/assets/projects/rubicon-catalogue/categories.jpg';
import catalogueNoticeBannerUrl from '@/assets/projects/rubicon-catalogue/notice-banner.jpg';
import catalogueProductsUrl from '@/assets/projects/rubicon-catalogue/products.jpg';
import invoicesBatchFinishedUrl from '@/assets/projects/rubicon-invoices/batch-finished.jpg';
import invoicesBatchQueueUrl from '@/assets/projects/rubicon-invoices/batch-queue.jpg';
import invoicesCompleteDataUrl from '@/assets/projects/rubicon-invoices/complete-invoice-data.jpg';
import rubiconWebHomeUrl from '@/assets/projects/rubicon-web/home.jpg';
import rubiconWebProductDetailUrl from '@/assets/projects/rubicon-web/product-detail.jpg';
import rubiconWebReviewsUrl from '@/assets/projects/rubicon-web/reviews.jpg';
import type { Translation } from '@/i18n/translations/es';

export const ProjectLinkKinds = {
  Web: 'web',
  Code: 'code',
  Demo: 'demo',
} as const;

export type ProjectLinkKind = (typeof ProjectLinkKinds)[keyof typeof ProjectLinkKinds];

export interface ProjectLink {
  kind: ProjectLinkKind;
  url: string;
}

interface ProjectMediaSource {
  /* La imagen; en un vídeo, el fotograma que se ve antes de reproducirlo. */
  imageUrl: string;
  videoUrl?: string;
}

export interface ProjectMedia extends ProjectMediaSource {
  description: string;
}

/* Clave de los textos de cada proyecto en los ficheros de traducción. */
export const ProjectTextKeys = {
  Requify: 'requify',
  Hackspain: 'hackspain',
  Hackudc: 'hackudc',
  RubiconWeb: 'rubiconWeb',
  RubiconInvoices: 'rubiconInvoices',
  RubiconCatalogue: 'rubiconCatalogue',
} as const;

export type ProjectTextKey = (typeof ProjectTextKeys)[keyof typeof ProjectTextKeys];

/* Lo que cada idioma escribe de un proyecto. Las descripciones siguen el orden de `media`. */
export interface ProjectText {
  name: string;
  /* Nombre corto para cuando el grupo ya da el contexto. */
  shortName: string;
  type: string;
  summary: string;
  problem: string;
  contribution: string;
  outcome: string;
  awardBadge?: string;
  mediaDescriptions: readonly string[];
}

type ProjectGroupKey = keyof Translation['projects']['groups'];

/* Lo que no cambia con el idioma: identidad, grupo, stack, enlaces e imágenes. */
interface ProjectBase {
  id: string;
  groupKey: ProjectGroupKey;
  technologies: readonly string[];
  links: readonly ProjectLink[];
  isPrivate?: boolean;
  /* En los proyectos en equipo se cuenta qué hicimos, no qué hice. */
  isTeamwork?: boolean;
}

interface ProjectDefinition extends ProjectBase {
  textKey: ProjectTextKey;
  media: readonly ProjectMediaSource[];
}

export interface Project extends ProjectBase, Omit<ProjectText, 'mediaDescriptions'> {
  mainMedia: ProjectMedia;
  gallery: readonly ProjectMedia[];
  /* Lo que se ve en la tarjeta: el vídeo si lo hay; si no, la captura principal. */
  coverMedia: ProjectMedia;
}

export interface ProjectGroup {
  id: string;
  name: string;
  context: string;
  projects: readonly Project[];
}

const PROJECT_DEFINITIONS: readonly ProjectDefinition[] = [
  {
    id: 'requify',
    textKey: ProjectTextKeys.Requify,
    groupKey: 'thesis',
    technologies: ['Manifest V3', 'React', 'TypeScript', 'Zustand', 'Vite', 'Vitest', 'Playwright'],
    links: [{ kind: ProjectLinkKinds.Code, url: 'https://github.com/AnderVarela/RequiFy' }],
    media: [
      { imageUrl: requifyControlPanelUrl },
      { imageUrl: requifyActiveRuleUrl },
      { imageUrl: requifyNewRuleUrl },
    ],
  },
  {
    id: 'hackspain-26',
    textKey: ProjectTextKeys.Hackspain,
    groupKey: 'hackathons',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'TanStack Query',
      'Python',
      'MuJoCo',
    ],
    links: [{ kind: ProjectLinkKinds.Code, url: 'https://github.com/STACKSPECT/Platform' }],
    media: [
      { imageUrl: hackspainEpisodeDashboardUrl },
      { imageUrl: hackspainSimulationCellPosterUrl, videoUrl: hackspainSimulationCellVideoUrl },
      { imageUrl: hackspainControlPanelUrl },
      { imageUrl: hackspainTeamUrl },
      { imageUrl: hackspainSimulatorDeskUrl },
    ],
    isTeamwork: true,
  },
  {
    id: 'hackudc-25',
    textKey: ProjectTextKeys.Hackudc,
    groupKey: 'hackathons',
    technologies: ['React', 'Redux Toolkit', 'JavaScript', 'Python', 'Flask', 'Denodo', 'Gemini'],
    links: [
      { kind: ProjectLinkKinds.Code, url: 'https://github.com/AnderVarela/HackUDC25-Denodo' },
    ],
    media: [
      { imageUrl: hackudcChatAnswerUrl },
      { imageUrl: hackudcNewChatUrl },
      { imageUrl: hackudcTeamUrl },
    ],
    isTeamwork: true,
  },
  {
    id: 'rubicon-web',
    textKey: ProjectTextKeys.RubiconWeb,
    groupKey: 'rubiconBakery',
    technologies: ['React', 'TypeScript', 'Vite', 'Zustand', 'CSS Modules', 'Vitest'],
    links: [{ kind: ProjectLinkKinds.Web, url: 'https://panaderiarubicon.es' }],
    media: [
      { imageUrl: rubiconWebHomeUrl },
      { imageUrl: rubiconWebProductDetailUrl },
      { imageUrl: rubiconWebReviewsUrl },
    ],
  },
  {
    id: 'rubicon-facturas',
    textKey: ProjectTextKeys.RubiconInvoices,
    groupKey: 'rubiconBakery',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tauri',
      'Python',
      'FastAPI',
      'OCR',
      'Playwright',
    ],
    links: [],
    media: [
      { imageUrl: invoicesCompleteDataUrl },
      { imageUrl: invoicesBatchQueueUrl },
      { imageUrl: invoicesBatchFinishedUrl },
    ],
    isPrivate: true,
  },
  {
    id: 'rubicon-catalogo',
    textKey: ProjectTextKeys.RubiconCatalogue,
    groupKey: 'rubiconBakery',
    technologies: ['React', 'TypeScript', 'Vite', 'Zustand', 'CSS Modules'],
    links: [],
    media: [
      { imageUrl: catalogueProductsUrl },
      { imageUrl: catalogueCategoriesUrl },
      { imageUrl: catalogueNoticeBannerUrl },
    ],
    isPrivate: true,
  },
];

const PROJECT_GROUPS: readonly { id: string; key: ProjectGroupKey }[] = [
  { id: 'trabajo-fin-de-master', key: 'thesis' },
  { id: 'hackatones', key: 'hackathons' },
  { id: 'panaderia-rubicon', key: 'rubiconBakery' },
];

export const PROJECT_COUNT = PROJECT_DEFINITIONS.length;

export function findProjectIndex(projectId: string): number {
  return PROJECT_DEFINITIONS.findIndex((project) => project.id === projectId);
}

function buildProject(definition: ProjectDefinition, translation: Translation): Project {
  const { textKey, media: mediaSources, ...languageIndependentData } = definition;
  const { mediaDescriptions, ...text } = translation.projects.items[textKey];
  const [mainMedia, ...gallery] = mediaSources.map((mediaSource, mediaIndex) => ({
    ...mediaSource,
    description: mediaDescriptions[mediaIndex] ?? '',
  }));

  if (!mainMedia) throw new Error(`El proyecto ${definition.id} no tiene captura principal`);

  return {
    ...languageIndependentData,
    ...text,
    mainMedia,
    gallery,
    coverMedia: gallery.find((media) => media.videoUrl) ?? mainMedia,
  };
}

const projectsByTranslation = new WeakMap<Translation, readonly Project[]>();

/* Los proyectos en el idioma de la traducción; cada idioma se construye una sola vez. */
export function listProjects(translation: Translation): readonly Project[] {
  const existingProjects = projectsByTranslation.get(translation);
  if (existingProjects) return existingProjects;

  const projects = PROJECT_DEFINITIONS.map((definition) => buildProject(definition, translation));
  projectsByTranslation.set(translation, projects);

  return projects;
}

export function listProjectGroups(translation: Translation): readonly ProjectGroup[] {
  return PROJECT_GROUPS.map(({ id, key }) => ({
    id,
    ...translation.projects.groups[key],
    projects: listProjects(translation).filter((project) => project.groupKey === key),
  }));
}
