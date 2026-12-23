import { clamp } from '@/utils/math';

import { INK_COLOR, mixColors, toCssColor, type RgbColor } from './canvas.helper';
import { CodeSilhouetteEffect, type CellColors } from './CodeSilhouetteEffect';
import { LUMINANCE_ALPHABET, LUMINANCE_ROWS } from './portraitLuminance.data';

const PORTRAIT_INK: RgbColor = [243, 244, 246];
const EMPTY_POINT = '.';
const ACCENT_SPARK_RATIO = 0.035;
/* En la portada el trazo es más fino, para que se reconozca la cara. */
const HERO_CELL_WIDTH = 6;
const CELL_WIDTH = 8;

function readPortraitLuminance(horizontal: number, vertical: number): number {
  const row =
    LUMINANCE_ROWS[Math.min(LUMINANCE_ROWS.length - 1, vertical * LUMINANCE_ROWS.length) | 0];
  const point = row?.charAt(Math.min(row.length - 1, Math.floor(horizontal * row.length)));

  if (!point || point === EMPTY_POINT) return -1;
  return LUMINANCE_ALPHABET.indexOf(point) / (LUMINANCE_ALPHABET.length - 1);
}

interface CodePortraitOptions {
  /* La misma imagen de la página, para no descargarla dos veces. */
  image: HTMLImageElement;
  isHeroPortrait: boolean;
  isStill: boolean;
}

/* La foto dibujada con caracteres de código; la lente deja ver la foto que hay debajo. */
export class CodePortraitEffect extends CodeSilhouetteEffect {
  private readonly image: HTMLImageElement;

  constructor(host: HTMLElement, { image, isHeroPortrait, isStill }: CodePortraitOptions) {
    super(host, { isPortrait: true, isHeroPortrait, isStill, startsWhenVisible: true });

    this.image = image;
    this.image.addEventListener('load', this.handleImageLoad);
    if (image.complete && image.naturalWidth > 0) this.markAsReady();
  }

  override destroy(): void {
    this.image.removeEventListener('load', this.handleImageLoad);
    super.destroy();
  }

  private readonly handleImageLoad = (): void => {
    this.markAsReady();
  };

  protected override countColumns(width: number): number {
    const cellWidth = this.options.isHeroPortrait ? HERO_CELL_WIDTH : CELL_WIDTH;
    return Math.round(clamp(width / cellWidth, 48, 112));
  }

  protected override drawShape(
    context: CanvasRenderingContext2D,
    width: number,
    height: number,
  ): void {
    context.drawImage(this.image, 0, 0, width, height);
    context.globalCompositeOperation = 'source-in';
    context.fillStyle = toCssColor(INK_COLOR);
    context.fillRect(0, 0, width, height);
  }

  protected override readBrightness(horizontal: number, vertical: number): number {
    return readPortraitLuminance(horizontal, vertical);
  }

  /* Casi todo en blanco; el acento, a chispas. */
  protected override resolveCellColors(brightness: number): CellColors {
    const isSpark = Math.random() < ACCENT_SPARK_RATIO;

    return {
      background: INK_COLOR,
      ink: isSpark
        ? this.accentColor
        : mixColors(INK_COLOR, PORTRAIT_INK, 0.24 + 0.76 * brightness),
    };
  }

  /* Empieza por el traje y sube hasta la cara. */
  protected override resolveOrder(_horizontal: number, vertical: number): number {
    return 1 - vertical;
  }

  /* El retrato es de código esté donde esté el scroll. */
  protected override resolveScrollProgress(): number {
    return 0;
  }

  protected override isCellVisible(order: number, isInsideLens: boolean): boolean {
    return this.options.isStill || (order < this.lens.introProgress && !isInsideLens);
  }
}
