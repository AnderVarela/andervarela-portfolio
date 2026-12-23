import { SectionIds } from '@/content/sections';

import { buildProjectHash, buildSectionHash, parseDeepLink } from './locationHash.helper';

describe('locationHash', () => {
  it('parses a section hash', () => {
    expect(parseDeepLink('#logros')).toEqual({
      sectionId: SectionIds.Awards,
      projectId: null,
    });
  });

  it('sends the hashes of renamed sections to the section that replaced them', () => {
    expect(parseDeepLink('#formacion').sectionId).toBe(SectionIds.Education);
    expect(parseDeepLink('#skills').sectionId).toBe(SectionIds.About);
  });

  it('parses a project hash', () => {
    expect(parseDeepLink('#proyectos/requify')).toEqual({
      sectionId: SectionIds.Projects,
      projectId: 'requify',
    });
  });

  it('ignores unknown sections', () => {
    expect(parseDeepLink('#main').sectionId).toBeNull();
    expect(parseDeepLink('').sectionId).toBeNull();
  });

  it('builds section and project hashes', () => {
    expect(buildSectionHash(SectionIds.About)).toBe('#sobre-mi');
    expect(buildProjectHash('requify')).toBe('#proyectos/requify');
  });
});
