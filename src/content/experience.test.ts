import { englishTranslation } from '@/i18n/translations/en';
import { spanishTranslation } from '@/i18n/translations/es';

import { describeTenure } from './experience';

describe('describeTenure', () => {
  it('counts years and months since May 2025', () => {
    expect(describeTenure(new Date(2026, 11, 23), spanishTranslation)).toBe('1 año y 7 meses');
    expect(describeTenure(new Date(2027, 5, 1), englishTranslation)).toBe('2 years and 1 month');
  });

  it('leaves out the part that is zero', () => {
    expect(describeTenure(new Date(2026, 4, 1), spanishTranslation)).toBe('1 año');
    expect(describeTenure(new Date(2025, 7, 1), spanishTranslation)).toBe('3 meses');
  });
});
