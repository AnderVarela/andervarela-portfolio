import { clamp } from '@/utils/math';

import {
  appendCoveringCanvas,
  centerText,
  clampRamp,
  CODE_FONT_FAMILY,
  createCanvas,
  getCanvasContext,
  GLYPHS_BY_DENSITY,
  INK_COLOR,
  measureDistanceToRectangle,
  readElementColor,
  resolvePixelRatio,
  toCssColor,
} from './canvas.helper';
import type { CodeEffect } from './codeEffect.types';

/* Fundidos que la rejilla respeta: el pie de la portada o la cabeza del cierre. */
export const CodeFieldPlacements = {
  Opening: 'opening',
  Closing: 'closing',
} as const;

export type CodeFieldPlacement = (typeof CodeFieldPlacements)[keyof typeof CodeFieldPlacements];

interface CodeFieldOptions {
  placement: CodeFieldPlacement;
  /* Elementos de la sección alrededor de los cuales el fondo se atenúa para que se lean. */
  calmSelector: string;
  isStill: boolean;
}

interface FieldGrid {
  width: number;
  columns: number;
  rows: number;
  cellSize: number;
  pixelRatio: number;
  /* Todos los caracteres ya dibujados: en tinta en la primera fila y en acento en la segunda. */
  atlas: HTMLCanvasElement;
  atlasCellSize: number;
  glyphSeeds: Uint8Array;
  opacity: Float32Array;
  heights: Float32Array;
}

const FIELD_GLYPHS = GLYPHS_BY_DENSITY.slice(0, 5).join('');
const POINTER_REACH = 150;
const CALM_MARGIN = 6;
const CALM_FADE = 64;
/* El dibujo va a menos fotogramas que la pantalla: es un fondo lento. */
const FRAME_MILLISECONDS = 58;
const FRAME_MILLISECONDS_WITH_POINTER = 38;
const OPACITY_REFRESH_PAINTS = 50;
const THICK_CURVE_PERIOD = 3;

/* Curvas de nivel de un relieve que se mueve despacio, dibujadas solo con caracteres. */
export class CodeFieldEffect implements CodeEffect {
  private readonly host: HTMLElement;
  private readonly section: HTMLElement;
  private readonly options: CodeFieldOptions;
  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly visibilityObserver: IntersectionObserver;
  private readonly sizeObserver: ResizeObserver;
  private grid: FieldGrid | null = null;
  private frameId = 0;
  private paintCount = 0;
  private paintedAt = 0;
  private time = Math.random() * 40 + 10;
  private isVisible = false;
  private isDestroyed = false;
  private isPointerInside = false;
  private pointerX = 0;
  private pointerY = 0;
  /* Cuánto se abre el relieve bajo el cursor, de 0 a 1. */
  private pointerForce = 0;

  constructor(host: HTMLElement, options: CodeFieldOptions) {
    this.host = host;
    this.options = options;
    this.section = host.closest('section') ?? host;
    this.canvas = appendCoveringCanvas(host);
    this.context = getCanvasContext(this.canvas);

    if (!options.isStill) {
      this.section.addEventListener('pointermove', this.trackPointer, { passive: true });
      this.section.addEventListener('pointerleave', this.releasePointer);
    }
    this.visibilityObserver = new IntersectionObserver(([entry]) => {
      this.isVisible = entry?.isIntersecting ?? false;
      this.requestFrame();
    });
    this.visibilityObserver.observe(host);
    this.sizeObserver = new ResizeObserver(() => this.buildGrid());
    this.sizeObserver.observe(host);
    void document.fonts.ready.then(() => {
      this.buildGrid();
    });
  }

  destroy(): void {
    this.isDestroyed = true;
    cancelAnimationFrame(this.frameId);
    this.visibilityObserver.disconnect();
    this.sizeObserver.disconnect();
    this.section.removeEventListener('pointermove', this.trackPointer);
    this.section.removeEventListener('pointerleave', this.releasePointer);
    this.canvas.remove();
  }

  private readonly trackPointer = (event: PointerEvent): void => {
    const hostRectangle = this.host.getBoundingClientRect();
    this.pointerX = event.clientX - hostRectangle.left;
    this.pointerY = event.clientY - hostRectangle.top;
    this.isPointerInside = true;
  };

  private readonly releasePointer = (): void => {
    this.isPointerInside = false;
  };

  private buildGrid(): void {
    const { clientWidth: width, clientHeight: height } = this.host;
    if (this.isDestroyed || !width || !height) return;

    const pixelRatio = resolvePixelRatio(width);
    const cellSize = width < 700 ? 10 : 11;
    const columns = Math.ceil(width / cellSize);
    const rows = Math.ceil(height / cellSize);
    this.canvas.width = Math.round(width * pixelRatio);
    this.canvas.height = Math.round(height * pixelRatio);

    this.grid = {
      width,
      columns,
      rows,
      cellSize,
      pixelRatio,
      ...this.buildAtlas(cellSize, pixelRatio),
      glyphSeeds: new Uint8Array(columns * rows).map(() => Math.random() * 256),
      opacity: new Float32Array(columns * rows),
      heights: new Float32Array((columns + 1) * (rows + 1)),
    };
    this.refreshOpacity(this.grid);
    this.paint(this.grid);
    this.requestFrame();
  }

  private buildAtlas(
    cellSize: number,
    pixelRatio: number,
  ): Pick<FieldGrid, 'atlas' | 'atlasCellSize'> {
    const atlasCellSize = Math.ceil(cellSize * pixelRatio);
    const atlas = createCanvas(atlasCellSize * FIELD_GLYPHS.length, atlasCellSize * 2);
    const atlasContext = getCanvasContext(atlas);
    centerText(
      atlasContext,
      `600 ${(cellSize * 0.98 * pixelRatio).toFixed(1)}px ${CODE_FONT_FAMILY}`,
    );

    [INK_COLOR, readElementColor(this.host)].forEach((color, row) => {
      atlasContext.fillStyle = toCssColor(color);
      Array.from(FIELD_GLYPHS).forEach((glyph, column) => {
        atlasContext.fillText(glyph, (column + 0.5) * atlasCellSize, (row + 0.54) * atlasCellSize);
      });
    });

    return { atlas, atlasCellSize };
  }

  private requestFrame(): void {
    const canAnimate = this.isVisible && this.grid && !this.options.isStill && !this.isDestroyed;
    if (!this.frameId && canAnimate) this.frameId = requestAnimationFrame(this.paintFrame);
  }

  private readonly paintFrame = (now: number): void => {
    this.frameId = 0;
    if (!this.isVisible || !this.grid) return;

    const frameLength =
      this.pointerForce > 0.05 ? FRAME_MILLISECONDS_WITH_POINTER : FRAME_MILLISECONDS;
    if (now - this.paintedAt > frameLength) {
      this.time += Math.min(0.1, (now - (this.paintedAt || now)) / 1000);
      this.paintedAt = now;
      this.pointerForce += ((this.isPointerInside ? 1 : 0) - this.pointerForce) * 0.12;
      this.paint(this.grid);
    }
    this.requestFrame();
  };

  /* Calmado en el centro, alrededor de los textos y donde el fondo se funde con la página. */
  private refreshOpacity({ columns, rows, cellSize, opacity }: FieldGrid): void {
    const hostRectangle = this.host.getBoundingClientRect();
    const calmRectangles = [...this.section.querySelectorAll(this.options.calmSelector)].map(
      (element) => {
        const { left, top, right, bottom } = element.getBoundingClientRect();
        return {
          left: left - hostRectangle.left,
          top: top - hostRectangle.top,
          right: right - hostRectangle.left,
          bottom: bottom - hostRectangle.top,
        };
      },
    );

    for (let cell = 0; cell < columns * rows; cell++) {
      const x = ((cell % columns) + 0.5) * cellSize;
      const y = (Math.floor(cell / columns) + 0.5) * cellSize;
      const calm = calmRectangles.reduce(
        (lowest, rectangle) =>
          Math.min(
            lowest,
            0.1 +
              0.9 * clampRamp(measureDistanceToRectangle(x, y, rectangle), CALM_MARGIN, CALM_FADE),
          ),
        1,
      );

      opacity[cell] =
        calm * this.resolvePlacementOpacity(x, y, columns * cellSize, rows * cellSize);
    }
  }

  private resolvePlacementOpacity(x: number, y: number, width: number, height: number): number {
    const horizontal = x / width;
    const vertical = y / height;

    if (this.options.placement === CodeFieldPlacements.Closing) {
      const distance = Math.hypot((horizontal - 0.5) / 0.75, (vertical - 0.5) / 0.62);
      const center = 0.4 + 0.6 * clampRamp(distance, 0.2, 0.75);
      return center * clampRamp(vertical, 0.12, 0.18) * (0.2 + 0.8 * clamp((height - 80 - y) / 70));
    }

    const distance = Math.hypot((horizontal - 0.5) / 0.6, (vertical - 0.44) / 0.7);
    const center = 0.27 + 0.73 * clampRamp(distance, 0.22, 0.7);
    return center * (0.13 + 0.87 * clampRamp(y, 40, 90)) * clamp((0.92 - vertical) / 0.26);
  }

  private updateHeights({ width, columns, rows, cellSize, heights }: FieldGrid): void {
    const { time, pointerX, pointerY, pointerForce } = this;
    const scale = 1 / clamp(width * 0.2, 215, 350);

    for (let row = 0; row <= rows; row++) {
      for (let column = 0; column <= columns; column++) {
        const x = column * cellSize;
        const y = row * cellSize;
        const a = x * scale;
        const b = y * scale;
        let height =
          Math.sin(a * 0.95 + time * 0.1 + 1.4 * Math.sin(b * 0.85 - time * 0.06)) +
          Math.sin(b * 1.15 - time * 0.08 + 1.2 * Math.sin(a * 0.7 + time * 0.05));

        if (pointerForce > 0.02) {
          const distance = ((x - pointerX) ** 2 + (y - pointerY) ** 2) / POINTER_REACH ** 2;
          if (distance < 6) height += Math.exp(-distance) * pointerForce * 0.9;
        }
        heights[row * (columns + 1) + column] = height * 2.7;
      }
    }
  }

  private paint(grid: FieldGrid): void {
    this.paintCount += 1;
    if (this.paintCount % OPACITY_REFRESH_PAINTS === 0) this.refreshOpacity(grid);
    this.updateHeights(grid);

    const { columns, rows, opacity } = grid;
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const cellOpacity = opacity[row * columns + column] ?? 0;
        if (cellOpacity >= 0.02) this.paintCell(grid, column, row, cellOpacity);
      }
    }
  }

  private paintCell(grid: FieldGrid, column: number, row: number, cellOpacity: number): void {
    const { columns, cellSize, pixelRatio, heights, glyphSeeds, atlas, atlasCellSize } = grid;
    const corner = row * (columns + 1) + column;
    const height = heights[corner] ?? 0;
    const slope = Math.max(
      0.035,
      Math.hypot(
        (heights[corner + 1] ?? 0) - height,
        (heights[corner + columns + 1] ?? 0) - height,
      ),
    );
    const curve = Math.round(height);
    // Cercanía a la curva de nivel, medida en casillas.
    const closeness = 1 - Math.abs(height - curve) / slope / 1.05;
    if (closeness <= 0) return;

    const isThick = curve % THICK_CURVE_PERIOD === 0;
    const seed = glyphSeeds[row * columns + column] ?? 0;
    const glow = this.measurePointerGlow((column + 0.5) * cellSize, (row + 0.5) * cellSize);
    const isLit = glow > 0.2 && seed < 330 * glow;
    const strength = isLit ? 1 : (isThick ? 0.64 : 0.36) + glow * 0.4;
    const glyphIndex = Math.min(
      FIELD_GLYPHS.length - 1,
      Math.floor(closeness * (isThick ? 11 : 6)) + (seed % 6),
    );

    this.context.globalAlpha = Math.min(1, (0.35 + 0.65 * closeness) * strength * cellOpacity);
    this.context.drawImage(
      atlas,
      glyphIndex * atlasCellSize,
      isLit ? atlasCellSize : 0,
      atlasCellSize,
      atlasCellSize,
      Math.round(column * cellSize * pixelRatio),
      Math.round(row * cellSize * pixelRatio),
      atlasCellSize,
      atlasCellSize,
    );
  }

  private measurePointerGlow(x: number, y: number): number {
    if (this.pointerForce <= 0.02) return 0;
    const distance = ((x - this.pointerX) ** 2 + (y - this.pointerY) ** 2) / POINTER_REACH ** 2;
    return Math.exp(-distance) * this.pointerForce;
  }
}
