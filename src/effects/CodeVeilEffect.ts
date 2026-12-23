import { clamp } from '@/utils/math';

import {
  appendCoveringCanvas,
  centerText,
  CODE_FONT_FAMILY,
  getCanvasContext,
  GLYPHS_BY_DENSITY,
  pickRandom,
  pickRandomGlyph,
  readElementColor,
  toCssColor,
} from './canvas.helper';
import type { CodeEffect } from './codeEffect.types';

const CELL_WIDTH = 20;
const MINIMUM_COLUMNS = 12;
const DISSOLVE_MILLISECONDS = 950;
/* Parte de la imagen que debe verse para que el velo empiece a deshacerse. */
const DISSOLVE_VISIBLE_RATIO = 0.3;
const EDGE_WIDTH = 0.13;
const VEIL_COLOR = '#101216';
const VEIL_INK = '#4b505b';
const EDGE_INK = '#0a0b0d';

interface VeilGrid {
  context: CanvasRenderingContext2D;
  columns: number;
  rows: number;
  cellSize: number;
  accentColor: string;
  /* Momento en el que desaparece cada casilla, de 0 a 1. */
  vanishOrder: Float32Array;
  vanishedCells: Uint8Array;
}

/* Capa de código que tapa una imagen y se deshace la primera vez que entra en pantalla. */
export class CodeVeilEffect implements CodeEffect {
  private readonly host: HTMLElement;
  private readonly observer: IntersectionObserver;
  private canvas: HTMLCanvasElement | null = null;
  private grid: VeilGrid | null = null;
  private frameId = 0;
  private startedAt = 0;

  constructor(host: HTMLElement) {
    this.host = host;
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        this.grid ??= this.cover();
        if (entry.intersectionRatio > DISSOLVE_VISIBLE_RATIO) this.startDissolving();
      },
      { threshold: [0, DISSOLVE_VISIBLE_RATIO + 0.01] },
    );
    this.observer.observe(host);
  }

  destroy(): void {
    cancelAnimationFrame(this.frameId);
    this.observer.disconnect();
    this.canvas?.remove();
  }

  private cover(): VeilGrid {
    const { clientWidth: width, clientHeight: height } = this.host;
    const columns = Math.max(MINIMUM_COLUMNS, Math.round(width / CELL_WIDTH));
    const cellSize = width / columns;
    const rows = Math.ceil(height / cellSize);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas = appendCoveringCanvas(this.host);
    this.canvas.width = Math.round(width * pixelRatio);
    this.canvas.height = Math.round(height * pixelRatio);
    const context = getCanvasContext(this.canvas);
    context.scale(pixelRatio, pixelRatio);
    centerText(context, `600 ${(cellSize * 0.74).toFixed(1)}px ${CODE_FONT_FAMILY}`);

    const grid: VeilGrid = {
      context,
      columns,
      rows,
      cellSize,
      accentColor: toCssColor(readElementColor(this.host)),
      vanishOrder: new Float32Array(columns * rows).map(
        (_, cell) =>
          ((cell % columns) / columns) * 0.45 +
          (Math.floor(cell / columns) / rows) * 0.2 +
          Math.random() * 0.35,
      ),
      vanishedCells: new Uint8Array(columns * rows),
    };
    this.paint(grid, 0);

    return grid;
  }

  private startDissolving(): void {
    this.observer.disconnect();
    this.startedAt = performance.now();
    this.frameId = requestAnimationFrame(this.dissolve);
  }

  private readonly dissolve = (now: number): void => {
    if (!this.grid) return;

    const progress = clamp((now - this.startedAt) / DISSOLVE_MILLISECONDS);
    this.paint(this.grid, progress * 1.03);
    if (progress < 1) this.frameId = requestAnimationFrame(this.dissolve);
    else this.canvas?.remove();
  };

  private paint(grid: VeilGrid, progress: number): void {
    const { context, columns, rows, cellSize, accentColor, vanishOrder, vanishedCells } = grid;

    for (let cell = 0; cell < columns * rows; cell++) {
      if (vanishedCells[cell]) continue;

      const x = (cell % columns) * cellSize;
      const y = Math.floor(cell / columns) * cellSize;
      const order = vanishOrder[cell] ?? 0;
      if (order < progress) {
        context.clearRect(x - 0.8, y - 0.8, cellSize + 1.6, cellSize + 1.6);
        vanishedCells[cell] = 1;
        continue;
      }
      // Tras el primer dibujo solo se renueva una de cada cuatro casillas por fotograma.
      if (progress && Math.random() > 0.25) continue;

      const isOnEdge = progress > 0 && order - progress < EDGE_WIDTH;
      context.fillStyle = isOnEdge ? accentColor : VEIL_COLOR;
      context.fillRect(x - 0.3, y - 0.3, cellSize + 0.6, cellSize + 0.6);
      context.fillStyle = isOnEdge ? EDGE_INK : VEIL_INK;
      context.fillText(
        pickRandomGlyph(pickRandom(GLYPHS_BY_DENSITY, '')),
        x + cellSize * 0.5,
        y + cellSize * 0.54,
      );
    }
  }
}
