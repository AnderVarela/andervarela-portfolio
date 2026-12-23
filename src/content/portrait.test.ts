import indexDocument from '../../index.html?raw';

import { HERO_PORTRAIT_SIZES } from './portrait';

describe('portrait', () => {
  it('preloads the hero portrait with the same sizes the image uses', () => {
    const preload = new DOMParser()
      .parseFromString(indexDocument, 'text/html')
      .querySelector('link[rel="preload"][as="image"]');

    expect(preload?.getAttribute('imagesizes')).toBe(HERO_PORTRAIT_SIZES);
  });
});
