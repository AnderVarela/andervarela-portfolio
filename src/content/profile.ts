import type { Translation } from '@/i18n/translations/es';

export const PROFILE_FIRST_NAME = 'Ander';
export const PROFILE_LAST_NAME = 'Varela';
export const PROFILE_NAME = `${PROFILE_FIRST_NAME} ${PROFILE_LAST_NAME}`;
export const PROFILE_CITY = 'A Coruña';
export const PROFILE_TIME_ZONE = 'Europe/Madrid';

export interface WorkingPrinciple {
  title: string;
  description: string;
}

export function listWorkingPrinciples(translation: Translation): readonly WorkingPrinciple[] {
  const { strictTyping, accessibility, performance, testing } = translation.about.principles;

  return [strictTyping, accessibility, performance, testing];
}
