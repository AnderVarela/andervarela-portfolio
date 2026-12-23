import type { MouseEvent } from 'react';

import { SectionIds, type SectionId } from '@/content/sections';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

import { buildSectionHash, replaceLocationHash } from './locationHash.helper';

/* Hueco que se deja encima de cada destino para que la cabecera fija no lo tape. */
const SECTION_OFFSET = 71;
const SCROLL_ANCHOR_OFFSET = 104;
const PROJECT_GROUP_OFFSET = 108;

/* Una sección que empieza con un fundido marca dentro el punto en el que se empieza a leer. */
const SCROLL_ANCHOR_SELECTOR = '[data-scroll-anchor]';

function measurePageTop(element: Element, offset: number): number {
  return element.getBoundingClientRect().top + window.scrollY - offset;
}

function measureSectionTop(sectionId: SectionId): number | null {
  if (sectionId === SectionIds.Home) return 0;

  const sectionElement = document.getElementById(sectionId);
  const anchorElement = sectionElement?.querySelector(SCROLL_ANCHOR_SELECTOR);
  if (anchorElement) return measurePageTop(anchorElement, SCROLL_ANCHOR_OFFSET);

  return sectionElement ? measurePageTop(sectionElement, SECTION_OFFSET) : null;
}

export function scrollToSection(sectionId: SectionId, isInstant = prefersReducedMotion()): void {
  const sectionTop = measureSectionTop(sectionId);
  if (sectionTop === null) return;

  window.scrollTo({ top: sectionTop, behavior: isInstant ? 'auto' : 'smooth' });
  replaceLocationHash(buildSectionHash(sectionId));
}

/* Sustituye el salto brusco del ancla por el scroll animado, conservando el href real. */
export function createSectionLinkHandler(sectionId: SectionId, onNavigate?: () => void) {
  return (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    onNavigate?.();
    scrollToSection(sectionId);
  };
}

export function createProjectGroupLinkHandler(groupId: string) {
  return (event: MouseEvent<HTMLAnchorElement>): void => {
    event.preventDefault();
    const groupElement = document.getElementById(groupId);
    if (!groupElement) return;

    window.scrollTo({
      top: measurePageTop(groupElement, PROJECT_GROUP_OFFSET),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };
}
