import { HeaderTones, type HeaderTone } from '@/stores/useScrollStore';
import { clamp } from '@/utils/math';

/* Desplazamiento a partir del cual la cabecera deja de ser transparente. */
const CLEAR_HEADER_SCROLL = 24;
/* La cabecera cambia de tono cuando los fundidos de la portada y del cierre pasan por debajo. */
const HERO_FADE_BOTTOM = 270;
const CONTACT_FADE_TOP = -40;

interface HeaderSurroundings {
  scrollPosition: number;
  heroBottom: number;
  contactTop: number;
}

/* El último elemento cuyo borde superior ha pasado la línea de lectura; el primero si ninguno. */
export function findLastElementAbove(tops: readonly number[], readingLine: number): number {
  return Math.max(
    0,
    tops.findLastIndex((top) => top < readingLine),
  );
}

export function resolveHeaderTone({
  scrollPosition,
  heroBottom,
  contactTop,
}: HeaderSurroundings): HeaderTone {
  if (heroBottom < HERO_FADE_BOTTOM && contactTop >= CONTACT_FADE_TOP) return HeaderTones.Page;
  return scrollPosition > CLEAR_HEADER_SCROLL ? HeaderTones.Silver : HeaderTones.Clear;
}

/* Avance de 0 a 1 de la frase que se va encendiendo palabra a palabra. */
export function computeStatementProgress(
  top: number,
  height: number,
  viewportHeight: number,
): number {
  return clamp((viewportHeight * 0.9 - top) / (viewportHeight * 0.5 + height * 0.6));
}
