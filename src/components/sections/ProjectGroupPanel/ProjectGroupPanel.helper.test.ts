import { isFeaturedProject } from './ProjectGroupPanel.helper';

describe('isFeaturedProject', () => {
  it('features the first card only when the group has an odd number of projects', () => {
    expect(isFeaturedProject(0, 1)).toBe(true);
    expect(isFeaturedProject(0, 3)).toBe(true);
    expect(isFeaturedProject(1, 3)).toBe(false);
    expect(isFeaturedProject(0, 2)).toBe(false);
  });
});
