const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const LIGHT_COLOR_SCHEME_QUERY = '(prefers-color-scheme: light)';
const PRECISE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

function matchesMediaQuery(query: string): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia(query).matches;
}

export function prefersReducedMotion(): boolean {
  return matchesMediaQuery(REDUCED_MOTION_QUERY);
}

export function prefersLightColorScheme(): boolean {
  return matchesMediaQuery(LIGHT_COLOR_SCHEME_QUERY);
}

/* Ratón o panel táctil, y no un dedo. */
export function hasPrecisePointer(): boolean {
  return matchesMediaQuery(PRECISE_POINTER_QUERY);
}
