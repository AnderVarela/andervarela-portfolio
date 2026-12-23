import type { Translation } from '@/i18n/translations/es';

import { localizeTechnologies, TranslatedTechnologies } from './technologies';

export const CURRENT_COMPANY = 'Kelea';

/* Mes de incorporación (los meses empiezan en 0): mayo de 2025. */
const START_YEAR = 2025;
const START_MONTH_INDEX = 4;
const MONTHS_PER_YEAR = 12;

/* Cada hito tiene su dibujo animado, que se elige por esta clave. */
export const MilestoneIds = {
  UiComponents: 'uiComponents',
  GlobalState: 'globalState',
  RepositoryQuality: 'repositoryQuality',
  ApiContracts: 'apiContracts',
} as const;

export type MilestoneId = (typeof MilestoneIds)[keyof typeof MilestoneIds];

export interface ExperienceMilestone {
  id: MilestoneId;
  title: string;
  description: string;
  technologies: readonly string[];
}

const TECHNOLOGIES_BY_MILESTONE: Record<MilestoneId, readonly string[]> = {
  [MilestoneIds.UiComponents]: ['React', 'TypeScript'],
  [MilestoneIds.GlobalState]: ['Zustand'],
  [MilestoneIds.RepositoryQuality]: ['Husky', 'Commitlint', 'Playwright'],
  [MilestoneIds.ApiContracts]: [TranslatedTechnologies.RestApis, TranslatedTechnologies.Contracts],
};

export function listExperienceMilestones(translation: Translation): readonly ExperienceMilestone[] {
  return Object.values(MilestoneIds).map((id) => ({
    id,
    ...translation.experience.milestones[id],
    technologies: localizeTechnologies(TECHNOLOGIES_BY_MILESTONE[id], translation),
  }));
}

function formatAmount(amount: number, singular: string, plural: string): string | null {
  if (amount === 0) return null;
  return `${amount} ${amount === 1 ? singular : plural}`;
}

/* Tiempo en el puesto actual, contado en meses completos: «1 año y 7 meses». */
export function describeTenure(today: Date, translation: Translation): string {
  const { year, years, month, months, and } = translation.experience.tenure;
  const elapsedMonths =
    (today.getFullYear() - START_YEAR) * MONTHS_PER_YEAR + today.getMonth() - START_MONTH_INDEX;
  const tenureMonths = Math.max(1, elapsedMonths);

  return [
    formatAmount(Math.floor(tenureMonths / MONTHS_PER_YEAR), year, years),
    formatAmount(tenureMonths % MONTHS_PER_YEAR, month, months),
  ]
    .filter((fragment) => fragment !== null)
    .join(` ${and} `);
}
