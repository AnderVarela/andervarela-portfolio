import type { CSSProperties } from 'react';

import type { SectionLightPlacement } from './SectionLight.types';

export function buildLightStyle({
  shift,
  height,
  top = '0',
}: SectionLightPlacement): CSSProperties {
  return { '--light-shift': shift, '--light-height': height, '--light-top': top } as CSSProperties;
}
