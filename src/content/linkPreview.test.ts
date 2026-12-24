import indexDocument from '../../index.html?raw';

import { spanishTranslation } from '@/i18n/translations/es';

const page = new DOMParser().parseFromString(indexDocument, 'text/html');

function readMeta(name: string) {
  return page
    .querySelector(`meta[property="${name}"], meta[name="${name}"]`)
    ?.getAttribute('content');
}

describe('link preview', () => {
  it('shares the same title and description the page shows', () => {
    const { title, description } = spanishTranslation.document;

    expect(page.title).toBe(title);
    expect(readMeta('description')).toBe(description);
    expect(readMeta('og:title')).toBe(title);
    expect(readMeta('og:description')).toBe(description);
  });

  it('keeps the title and description short enough not to be cut', () => {
    expect(readMeta('og:title')?.length).toBeLessThan(60);
    expect(readMeta('og:description')?.length).toBeLessThan(150);
  });

  it('points to the large image with an absolute URL', () => {
    expect(readMeta('og:image')).toMatch(/^https:\/\/andervarela\.es\/.+\.jpg$/);
    expect(readMeta('twitter:card')).toBe('summary_large_image');
  });
});
