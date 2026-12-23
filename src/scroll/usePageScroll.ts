import { useEffect } from 'react';

import { SectionIds, SECTIONS } from '@/content/sections';
import { useScrollStore } from '@/stores/useScrollStore';
import { clamp } from '@/utils/math';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

import {
  computeStatementProgress,
  findLastElementAbove,
  resolveHeaderTone,
} from './pageScroll.helper';

const PROJECT_GROUP_SELECTOR = '[data-project-group]';
const STATEMENT_SELECTOR = '[data-statement]';
/* Altura de la pantalla a la que una sección, o un grupo de proyectos, pasa a ser el actual. */
const SECTION_READING_LINE = 0.4;
const PROJECT_GROUP_READING_LINE = 0.5;

function applyScrollDrivenStyles(heroElement: HTMLElement): void {
  const statementElement = document.querySelector<HTMLElement>(STATEMENT_SELECTOR);
  const isStill = prefersReducedMotion();
  const heroProgress = isStill ? 0 : clamp(window.scrollY / window.innerHeight);

  heroElement.style.setProperty('--hero-progress', heroProgress.toFixed(3));

  if (!statementElement) return;
  const { top, height } = statementElement.getBoundingClientRect();
  const statementProgress = isStill ? 1 : computeStatementProgress(top, height, window.innerHeight);
  statementElement.style.setProperty('--statement-progress', statementProgress.toFixed(3));
}

function readPageScroll(): void {
  const heroElement = document.getElementById(SectionIds.Home);
  const contactElement = document.getElementById(SectionIds.Contact);
  if (!heroElement || !contactElement) return;

  const sectionTops = SECTIONS.map(
    ({ id }) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
  );
  const projectGroupTops = [...document.querySelectorAll(PROJECT_GROUP_SELECTOR)].map(
    (element) => element.getBoundingClientRect().top,
  );
  const activeSection =
    SECTIONS[findLastElementAbove(sectionTops, window.innerHeight * SECTION_READING_LINE)];

  applyScrollDrivenStyles(heroElement);
  useScrollStore.getState().updateScroll({
    activeSectionId: activeSection?.id ?? SectionIds.Home,
    activeProjectGroupIndex: findLastElementAbove(
      projectGroupTops,
      window.innerHeight * PROJECT_GROUP_READING_LINE,
    ),
    headerTone: resolveHeaderTone({
      scrollPosition: window.scrollY,
      heroBottom: heroElement.getBoundingClientRect().bottom,
      contactTop: contactElement.getBoundingClientRect().top,
    }),
  });
}

/* Traduce la posición de scroll a la sección actual y a las variables CSS que animan la portada. */
export function usePageScroll(): void {
  useEffect(() => {
    readPageScroll();
    window.addEventListener('scroll', readPageScroll, { passive: true });
    window.addEventListener('resize', readPageScroll);

    return () => {
      window.removeEventListener('scroll', readPageScroll);
      window.removeEventListener('resize', readPageScroll);
    };
  }, []);
}
