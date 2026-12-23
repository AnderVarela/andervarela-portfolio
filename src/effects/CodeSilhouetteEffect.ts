import { clamp } from '@/utils/math';

import {
  appendCoveringCanvas,
  centerText,
  CODE_FONT_FAMILY,
  createCanvas,
  getCanvasContext,
  GLYPHS_BY_DENSITY,
  pickRandom,
  pickRandomGlyph,
  readElementColor,
  resolvePixelRatio,
  toCssColor,
  type RgbColor,
} from './canvas.helper';
import type { CodeEffect } from './codeEffect.types';
import { CodeLens, type LensPart } from './CodeLens';

export interface CellColors {
  background: RgbColor;
  ink: RgbColor;
}

interface SilhouetteOptions {
  isPortrait: boolean;
  isHeroPortrait: boolean;
  /* Con «reducir movimiento» se dibuja una vez, entera, y no se anima. */
  isStill: boolean;
  /* Espera a que se vea el propio dibujo; si no, basta con que se vea su sección. */
  startsWhenVisible: boolean;
}

interface Grid {
  columns: number;
  rows: number;
  cellSize: number;
  pixelRatio: number;
  /* La silueta entera, ya convertida en código. */
  layer: HTMLCanvasElement;
  layerContext: CanvasRenderingContext2D;
  /* Un píxel por casilla: dice cuáles se ven en cada fotograma. */
  mask: HTMLCanvasElement;
  maskContext: CanvasRenderingContext2D;
  maskPixels: ImageData;
  brightness: Float32Array;
  noise: Float32Array;
  drawnCells: number[];
}

const VISIBILITY_THRESHOLD = 0.25;
const COLOR_CHECK_FRAMES = 24;
const REFRESHED_CELLS_RATIO = 0.02;
const OPAQUE = 255;

/*
 * Una silueta hecha con casillas de código. De ella solo se ven las casillas que deciden la lente,
 * la aparición inicial y el scroll; cada subclase aporta la forma, la luz y los colores.
 */
export abstract class CodeSilhouetteEffect implements CodeEffect {
  protected readonly host: HTMLElement;
  protected readonly lens: CodeLens;
  protected readonly options: SilhouetteOptions;
  protected accentColor: RgbColor;

  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D;
  private readonly lensPart: LensPart;
  private readonly visibilityObserver: IntersectionObserver;
  private readonly sizeObserver: ResizeObserver;
  private grid: Grid | null = null;
  private frameId = 0;
  private frameCount = 0;
  private isVisible = false;
  private isReady = false;
  private isDestroyed = false;
  private hasPaintedCells = false;

  constructor(host: HTMLElement, options: SilhouetteOptions) {
    const section = host.closest('section') ?? document.body;

    this.host = host;
    this.options = options;
    this.accentColor = readElementColor(host);
    this.canvas = appendCoveringCanvas(host);
    this.context = getCanvasContext(this.canvas);
    this.lens = CodeLens.of(section);
    this.lensPart = {
      host,
      isPortrait: options.isPortrait,
      isHeroPortrait: options.isHeroPortrait,
    };
    this.lens.add(this.lensPart);

    this.visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        this.isVisible = entry?.isIntersecting ?? false;
        if (this.isVisible) this.lens.markAsSeen();
        this.requestFrame();
      },
      { threshold: options.startsWhenVisible ? VISIBILITY_THRESHOLD : 0 },
    );
    this.visibilityObserver.observe(options.startsWhenVisible ? host : section);
    this.sizeObserver = new ResizeObserver(() => this.buildGrid());
    this.sizeObserver.observe(host);
  }

  destroy(): void {
    this.isDestroyed = true;
    cancelAnimationFrame(this.frameId);
    this.visibilityObserver.disconnect();
    this.sizeObserver.disconnect();
    this.lens.remove(this.lensPart);
    this.canvas.remove();
  }

  /* La subclase avisa cuando ya tiene la foto o la fuente que necesita para dibujar. */
  protected markAsReady(): void {
    this.isReady = true;
    this.buildGrid();
  }

  protected abstract countColumns(width: number): number;
  protected abstract drawShape(
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
    pixelRatio: number,
  ): void;
  /* Luz de 0 a 1 en un punto de la silueta; negativa donde no hay nada que dibujar. */
  protected abstract readBrightness(horizontal: number, vertical: number): number;
  protected abstract resolveCellColors(brightness: number): CellColors;
  /* En qué momento de la aparición le toca a cada punto, de 0 a 1. */
  protected abstract resolveOrder(horizontal: number, vertical: number): number;
  /* Cuánto se ha convertido en código al hacer scroll, de 0 a algo más de 1. */
  protected abstract resolveScrollProgress(scrolledScreens: number): number;
  protected abstract isCellVisible(order: number, isInsideLens: boolean, scroll: number): boolean;

  private buildGrid(): void {
    const { clientWidth: width, clientHeight: height } = this.host;
    if (!this.isReady || this.isDestroyed || !width || !height) return;

    const pixelRatio = resolvePixelRatio(width);
    this.canvas.width = Math.round(width * pixelRatio);
    this.canvas.height = Math.round(height * pixelRatio);
    this.accentColor = readElementColor(this.host);

    const columns = this.countColumns(width);
    const cellSize = this.canvas.width / columns;
    const rows = Math.ceil(this.canvas.height / cellSize);
    const layer = createCanvas(this.canvas.width, this.canvas.height);
    const layerContext = getCanvasContext(layer);
    const mask = createCanvas(columns, rows);
    const maskContext = getCanvasContext(mask);

    this.drawShape(layerContext, layer.width, layer.height, pixelRatio);
    layerContext.globalCompositeOperation = 'source-atop';
    centerText(layerContext, `700 ${(cellSize * 1.24).toFixed(2)}px ${CODE_FONT_FAMILY}`);

    this.grid = {
      columns,
      rows,
      cellSize,
      pixelRatio,
      layer,
      layerContext,
      mask,
      maskContext,
      maskPixels: maskContext.createImageData(columns, rows),
      brightness: new Float32Array(columns * rows),
      noise: new Float32Array(columns * rows).map(() => Math.random()),
      drawnCells: [],
    };
    this.fillGrid(this.grid);
    this.hasPaintedCells = true;
    this.requestFrame();
  }

  private fillGrid(grid: Grid): void {
    const { columns, rows, cellSize, layer, brightness, drawnCells } = grid;

    for (let cell = 0; cell < columns * rows; cell++) {
      const column = cell % columns;
      const row = Math.floor(cell / columns);
      const cellBrightness = this.readBrightness(
        (column + 0.5) / columns,
        ((row + 0.5) * cellSize) / layer.height,
      );
      brightness[cell] = cellBrightness;
      if (cellBrightness < 0) continue;

      drawnCells.push(cell);
      this.drawCell(grid, cell);
    }
  }

  private drawCell({ columns, cellSize, layerContext, brightness }: Grid, cell: number): void {
    const column = cell % columns;
    const row = Math.floor(cell / columns);
    const cellBrightness = clamp((brightness[cell] ?? 0) + (Math.random() - 0.5) * 0.12);
    const { background, ink } = this.resolveCellColors(cellBrightness);
    const densityIndex = Math.min(5, Math.floor(cellBrightness * 6));

    layerContext.fillStyle = toCssColor(background);
    layerContext.fillRect(
      column * cellSize - 0.5,
      row * cellSize - 0.5,
      cellSize + 1,
      cellSize + 1,
    );
    layerContext.fillStyle = toCssColor(ink);
    layerContext.fillText(
      pickRandomGlyph(GLYPHS_BY_DENSITY[densityIndex] ?? ''),
      (column + 0.5) * cellSize,
      (row + 0.54) * cellSize,
    );
  }

  private requestFrame(): void {
    if (this.frameId || !this.isVisible || !this.grid || this.isDestroyed) return;
    this.frameId = requestAnimationFrame(this.paintFrame);
  }

  private readonly paintFrame = (now: number): void => {
    this.frameId = 0;
    if (!this.isVisible || !this.grid) return;

    this.lens.update(now);
    this.rebuildIfColorChanged();
    if (this.updateMask(this.grid)) this.paintVisibleCells(this.grid);
    else if (this.hasPaintedCells) this.clear();

    if (!this.options.isStill) this.requestFrame();
  };

  private rebuildIfColorChanged(): void {
    this.frameCount += 1;
    if (this.frameCount % COLOR_CHECK_FRAMES) return;
    if (readElementColor(this.host).join() !== this.accentColor.join()) this.buildGrid();
  }

  /* Decide qué casillas se ven en este fotograma y dice si hay alguna. */
  private updateMask({ columns, rows, noise, maskPixels }: Grid): boolean {
    const hostRectangle = this.host.getBoundingClientRect();
    if (!hostRectangle.width) return false;

    const cellWidth = hostRectangle.width / columns;
    const lensColumn = (this.lens.x - hostRectangle.left) / cellWidth;
    const lensRow = (this.lens.y - hostRectangle.top) / cellWidth;
    const lensRadius = this.lens.radius / cellWidth;
    const lensReach = lensRadius * (this.options.isHeroPortrait ? 1.55 : 1.12);
    const scrollProgress = this.resolveScrollProgress(this.lens.scrolledScreens);
    let hasVisibleCells = false;

    for (let cell = 0; cell < columns * rows; cell++) {
      const column = cell % columns;
      const row = Math.floor(cell / columns);
      const cellNoise = noise[cell] ?? 0;
      const order = this.resolveOrder(column / columns, row / rows) * 0.62 + cellNoise * 0.38;
      const isInsideLens =
        lensRadius > 0.6 &&
        Math.hypot(column - lensColumn, row - lensRow) + cellNoise * lensRadius * 0.42 < lensReach;
      const isVisible = this.isCellVisible(order, isInsideLens, scrollProgress);

      maskPixels.data[cell * 4 + 3] = isVisible ? OPAQUE : 0;
      hasVisibleCells ||= isVisible;
    }

    return hasVisibleCells;
  }

  private paintVisibleCells(grid: Grid): void {
    const { context, canvas } = this;
    const { columns, rows, cellSize, layer, mask, maskContext, maskPixels, drawnCells } = grid;

    if (!this.options.isStill) {
      const refreshedCells = Math.round(drawnCells.length * REFRESHED_CELLS_RATIO);
      for (let index = 0; index < refreshedCells; index++) {
        this.drawCell(grid, pickRandom(drawnCells, 0));
      }
    }

    maskContext.putImageData(maskPixels, 0, 0);
    context.globalCompositeOperation = 'source-over';
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(layer, 0, 0);
    context.globalCompositeOperation = 'destination-in';
    context.imageSmoothingEnabled = false;
    context.drawImage(mask, 0, 0, columns * cellSize, rows * cellSize);
    this.hasPaintedCells = true;
  }

  private clear(): void {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.hasPaintedCells = false;
  }
}
