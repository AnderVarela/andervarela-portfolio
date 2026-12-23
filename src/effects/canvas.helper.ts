import { clamp } from '@/utils/math';

export type RgbColor = readonly [red: number, green: number, blue: number];

export const INK_COLOR: RgbColor = [10, 11, 13];
export const WHITE_COLOR: RgbColor = [255, 255, 255];
export const CODE_FONT_FAMILY = '"Geist Mono", ui-monospace, Menlo, monospace';

/* De menos a más tinta: los caracteres densos dibujan las zonas con más luz. */
export const GLYPHS_BY_DENSITY: readonly string[] = [
  '.:-,',
  ';=+~',
  '</>*',
  '(){}[]',
  'ifnxr',
  '#$%&@',
];

const WIDE_CANVAS_WIDTH = 900;

/* Sin observadores (tests, navegadores muy antiguos) la página se ve entera, pero sin efectos. */
export function supportsCodeEffects(): boolean {
  return typeof IntersectionObserver !== 'undefined' && typeof ResizeObserver !== 'undefined';
}

export function pickRandom<Item>(items: ArrayLike<Item>, fallback: Item): Item {
  return items[Math.floor(Math.random() * items.length)] ?? fallback;
}

export function pickRandomGlyph(glyphs: string): string {
  return glyphs.charAt(Math.floor(Math.random() * glyphs.length));
}

export function mixColors(start: RgbColor, end: RgbColor, ratio: number): RgbColor {
  const mixChannel = (channel: 0 | 1 | 2): number =>
    Math.round(start[channel] + (end[channel] - start[channel]) * ratio);

  return [mixChannel(0), mixChannel(1), mixChannel(2)];
}

export function toCssColor(color: RgbColor): string {
  return `rgb(${color.join(',')})`;
}

/* El color de los efectos es el `color` heredado del elemento que los aloja. */
export function readElementColor(element: Element): RgbColor {
  const channels = getComputedStyle(element).color.match(/[\d.]+/g) ?? [];
  const [red = 255, green = 255, blue = 255] = channels.map(Number);

  return [red, green, blue];
}

export function createCanvas(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));

  return canvas;
}

export function getCanvasContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const context = canvas.getContext('2d');
  if (!context) throw new Error('El navegador no puede dibujar en canvas');

  return context;
}

/* Añade al elemento un canvas que lo ocupa entero. */
export function appendCoveringCanvas(host: HTMLElement): HTMLCanvasElement {
  const canvas = createCanvas(1, 1);
  Object.assign(canvas.style, {
    position: 'absolute',
    inset: '0',
    maxWidth: 'none',
    width: '100%',
    height: '100%',
  });
  host.append(canvas);

  return canvas;
}

/* En los lienzos grandes se baja la resolución para no penalizar la fluidez. */
export function resolvePixelRatio(width: number): number {
  return Math.min(window.devicePixelRatio || 1, width > WIDE_CANVAS_WIDTH ? 1.5 : 2);
}

export function centerText(context: CanvasRenderingContext2D, font: string): void {
  context.font = font;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
}

/* Distancia de un punto a un rectángulo; 0 si está dentro. */
export function measureDistanceToRectangle(
  x: number,
  y: number,
  rectangle: { left: number; top: number; right: number; bottom: number },
): number {
  return Math.hypot(
    Math.max(rectangle.left - x, 0, x - rectangle.right),
    Math.max(rectangle.top - y, 0, y - rectangle.bottom),
  );
}

export function clampRamp(value: number, start: number, length: number): number {
  return clamp((value - start) / length);
}
