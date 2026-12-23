import { HeaderTones } from '@/stores/useScrollStore';

import {
  computeStatementProgress,
  findLastElementAbove,
  resolveHeaderTone,
} from './pageScroll.helper';

describe('findLastElementAbove', () => {
  it('returns the last element that has crossed the reading line', () => {
    expect(findLastElementAbove([-900, -100, 300, 900], 320)).toBe(2);
  });

  it('falls back to the first element when none has crossed it', () => {
    expect(findLastElementAbove([500, 900], 320)).toBe(0);
  });
});

describe('resolveHeaderTone', () => {
  it('is clear at the top and silver while the hero is behind it', () => {
    expect(resolveHeaderTone({ scrollPosition: 0, heroBottom: 800, contactTop: 9000 })).toBe(
      HeaderTones.Clear,
    );
    expect(resolveHeaderTone({ scrollPosition: 200, heroBottom: 600, contactTop: 8800 })).toBe(
      HeaderTones.Silver,
    );
  });

  it('takes the page colour between the hero and the contact section', () => {
    expect(resolveHeaderTone({ scrollPosition: 2000, heroBottom: -1200, contactTop: 5000 })).toBe(
      HeaderTones.Page,
    );
    expect(resolveHeaderTone({ scrollPosition: 9000, heroBottom: -8200, contactTop: -60 })).toBe(
      HeaderTones.Silver,
    );
  });
});

describe('computeStatementProgress', () => {
  it('goes from 0 below the fold to 1 once it has been read', () => {
    expect(computeStatementProgress(800, 300, 800)).toBe(0);
    expect(computeStatementProgress(-200, 300, 800)).toBe(1);
  });
});
