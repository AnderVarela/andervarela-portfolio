import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

import {
  buildProjectHash,
  buildSectionHash,
  replaceLocationHash,
} from '@/scroll/locationHash.helper';
import { useProjectDetailStore } from '@/stores/useProjectDetailStore';
import { useScrollStore } from '@/stores/useScrollStore';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

export const OPENING_ANIMATION_MILLISECONDS = 620;
const CLOSING_ANIMATION_MILLISECONDS = 420;
const CONTENT_ANIMATION_MILLISECONDS = 560;
const CONTENT_ANIMATION_DELAY_MILLISECONDS = 260;
const FULL_SCREEN_CLIP = 'inset(0px 0px 0px 0px round 0px)';
/* Sin tarjeta a la vista (por ejemplo, al llegar por URL) la ficha sube desde abajo. */
const BELOW_SCREEN_CLIP = 'inset(100% 0px 0px 0px round 24px)';
const COVER_RADIUS = 14;
const STEP_BY_ARROW_KEY: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

/* jsdom y algunos navegadores antiguos no tienen Web Animations: la ficha aparece sin más. */
function canAnimate(element: HTMLElement): boolean {
  return typeof element.animate === 'function' && !prefersReducedMotion();
}

function scrollToTop(element: HTMLElement | null): void {
  if (element) element.scrollTop = 0;
}

/* Recorte de la ficha que coincide con la imagen de su tarjeta. */
function buildCoverClip(projectId: string): string {
  const cover = document.querySelector(`[data-project-cover="${projectId}"]`);
  const rectangle = cover?.getBoundingClientRect();
  if (!rectangle || rectangle.bottom < 0 || rectangle.top > window.innerHeight) {
    return BELOW_SCREEN_CLIP;
  }

  const insets = [
    rectangle.top,
    window.innerWidth - rectangle.right,
    window.innerHeight - rectangle.bottom,
    rectangle.left,
  ].map((inset) => `${Math.max(0, inset)}px`);

  return `inset(${insets.join(' ')} round ${COVER_RADIUS}px)`;
}

/* La ficha crece desde la imagen de la tarjeta al abrirse y vuelve a ella antes de desmontarse. */
export function useProjectDetailTransition(
  panelReference: RefObject<HTMLElement | null>,
  projectId: string,
): () => void {
  const closeProject = useProjectDetailStore((state) => state.closeProject);
  const closeTimeoutId = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openingProjectId = useRef(projectId);

  useLayoutEffect(() => {
    const panel = panelReference.current;
    if (!panel || !canAnimate(panel)) return undefined;

    const opening = panel.animate(
      [{ clipPath: buildCoverClip(openingProjectId.current) }, { clipPath: FULL_SCREEN_CLIP }],
      { duration: OPENING_ANIMATION_MILLISECONDS, easing: 'cubic-bezier(0.7, 0, 0.15, 1)' },
    );

    return () => {
      opening.cancel();
      clearTimeout(closeTimeoutId.current);
      closeTimeoutId.current = undefined;
    };
  }, [panelReference]);

  return function requestClose(): void {
    const panel = panelReference.current;
    if (closeTimeoutId.current !== undefined) return;
    if (!panel || !canAnimate(panel)) {
      closeProject();
      return;
    }

    panel.animate([{ clipPath: FULL_SCREEN_CLIP }, { clipPath: buildCoverClip(projectId) }], {
      duration: CLOSING_ANIMATION_MILLISECONDS,
      easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
      fill: 'forwards',
    });
    closeTimeoutId.current = setTimeout(closeProject, CLOSING_ANIMATION_MILLISECONDS);
  };
}

/* Al pasar a otro proyecto se vuelve arriba y el foco va a su título, para que se anuncie. */
export function useProjectChange(
  panelReference: RefObject<HTMLElement | null>,
  contentReference: RefObject<HTMLElement | null>,
  titleReference: RefObject<HTMLElement | null>,
  projectId: string,
): void {
  const shownProjectId = useRef<string>(undefined);

  useLayoutEffect(() => {
    const content = contentReference.current;
    const isOpening = shownProjectId.current === undefined;
    if (shownProjectId.current === projectId) return;
    shownProjectId.current = projectId;

    if (!isOpening) {
      scrollToTop(panelReference.current);
      titleReference.current?.focus({ preventScroll: true });
    }
    if (!content || !canAnimate(content)) return;

    content.animate(
      [
        { opacity: 0, transform: 'translateY(36px)' },
        { opacity: 1, transform: 'none' },
      ],
      {
        duration: CONTENT_ANIMATION_MILLISECONDS,
        delay: isOpening ? CONTENT_ANIMATION_DELAY_MILLISECONDS : 0,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        fill: 'backwards',
      },
    );
  }, [panelReference, contentReference, titleReference, projectId]);
}

/* Las flechas izquierda y derecha pasan al proyecto anterior y al siguiente sin cerrar. */
export function useAdjacentProjectKeys(): void {
  useEffect(() => {
    function showAdjacentProjectOnArrow(event: KeyboardEvent): void {
      const step = STEP_BY_ARROW_KEY[event.key];
      // En el vídeo, las flechas avanzan y retroceden.
      if (step === undefined || event.target instanceof HTMLVideoElement) return;
      useProjectDetailStore.getState().showAdjacentProject(step);
    }

    window.addEventListener('keydown', showAdjacentProjectOnArrow);
    return () => {
      window.removeEventListener('keydown', showAdjacentProjectOnArrow);
    };
  }, []);
}

/* Cada ficha tiene URL propia para poder compartirla; al cerrar vuelve la de la sección. */
export function useProjectLocationHash(projectId: string): void {
  useEffect(() => {
    replaceLocationHash(buildProjectHash(projectId));
  }, [projectId]);

  useEffect(() => {
    return () => {
      replaceLocationHash(buildSectionHash(useScrollStore.getState().activeSectionId));
    };
  }, []);
}
