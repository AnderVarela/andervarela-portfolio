import { clamp } from '@/utils/math';

import { INK_COLOR, mixColors, toCssColor } from './canvas.helper';
import { CodeSilhouetteEffect, type CellColors } from './CodeSilhouetteEffect';
import { FONT_ASCENT, FONT_DESCENT, type WordOutline } from './wordOutlines.data';

const CELL_WIDTH = 8;
const MINIMUM_COLUMNS = 12;
const OUTLINE_UNITS_PER_EM = 1000;

interface CodeWordOptions {
  outline: WordOutline;
  /* De qué lado empieza a llenarse. */
  fillsFromEnd: boolean;
  /* Al bajar, las letras se quedan en código. */
  followsScroll: boolean;
}

/* Las letras de una palabra, rellenas de código justo encima del texto real. */
export class CodeWordEffect extends CodeSilhouetteEffect {
  private readonly wordOptions: CodeWordOptions;
  private readonly outlinePath: Path2D;

  constructor(host: HTMLElement, wordOptions: CodeWordOptions) {
    super(host, {
      isPortrait: false,
      isHeroPortrait: false,
      isStill: false,
      startsWhenVisible: !wordOptions.followsScroll,
    });
    this.wordOptions = wordOptions;
    this.outlinePath = new Path2D(wordOptions.outline.path);

    void document.fonts.ready.then(() => {
      this.markAsReady();
    });
  }

  protected override countColumns(width: number): number {
    return Math.max(MINIMUM_COLUMNS, Math.round(width / CELL_WIDTH));
  }

  protected override drawShape(
    context: CanvasRenderingContext2D,
    _width: number,
    _height: number,
    pixelRatio: number,
  ): void {
    const textElement = this.host.parentElement ?? this.host;
    const textStyle = getComputedStyle(textElement);
    const fontSize = parseFloat(textStyle.fontSize);
    const lineHeight = parseFloat(textStyle.lineHeight) || fontSize;
    const textNode = document.createTreeWalker(textElement, NodeFilter.SHOW_TEXT).nextNode();
    const textRange = document.createRange();
    textRange.selectNodeContents(textNode ?? textElement);

    const hostRectangle = this.host.getBoundingClientRect();
    const left = textRange.getBoundingClientRect().left - hostRectangle.left;
    const lineTop = textElement.getBoundingClientRect().top - hostRectangle.top;
    const contentHeight = (FONT_ASCENT + FONT_DESCENT) * fontSize;
    const baseline = lineTop + (lineHeight - contentHeight) / 2 + FONT_ASCENT * fontSize;

    context.save();
    context.scale(pixelRatio, pixelRatio);
    context.translate(left, baseline);
    context.scale(fontSize / OUTLINE_UNITS_PER_EM, fontSize / OUTLINE_UNITS_PER_EM);
    context.fillStyle = toCssColor(this.accentColor);
    context.fill(this.outlinePath);
    context.restore();
  }

  protected override readBrightness(): number {
    return 0.25 + Math.random() * 0.75;
  }

  /* Letras del color de acento con el código en negro. */
  protected override resolveCellColors(brightness: number): CellColors {
    return {
      background: this.accentColor,
      ink: mixColors(this.accentColor, INK_COLOR, 0.35 + 0.65 * brightness),
    };
  }

  protected override resolveOrder(horizontal: number): number {
    return this.wordOptions.fillsFromEnd ? 1 - horizontal : horizontal;
  }

  protected override resolveScrollProgress(scrolledScreens: number): number {
    if (!this.wordOptions.followsScroll) return 0;
    return clamp((scrolledScreens - 0.015) / 0.16) * 1.02;
  }

  /* Al entrar es todo código y se va aclarando hasta dejar el texto; al bajar, vuelve. */
  protected override isCellVisible(order: number, isInsideLens: boolean, scroll: number): boolean {
    return 1.0001 - order >= this.lens.introProgress || order < scroll || isInsideLens;
  }
}
