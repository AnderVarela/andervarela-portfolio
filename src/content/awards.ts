import type { Translation } from '@/i18n/translations/es';

export interface Award {
  figure: string;
  description: string;
}

export function listAwards(translation: Translation): readonly Award[] {
  const { firstPlaceFigure, hackspain, hackudc, thesis, cloudCertification } = translation.awards;

  return [
    { figure: firstPlaceFigure, description: hackspain },
    { figure: firstPlaceFigure, description: hackudc },
    { figure: '10', description: thesis },
    { figure: 'AWS', description: cloudCertification },
  ];
}
