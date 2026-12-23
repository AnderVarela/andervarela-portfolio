import {
  centerText,
  CODE_FONT_FAMILY,
  createCanvas,
  getCanvasContext,
  pickRandomGlyph,
} from './canvas.helper';
import type { CodeEffect } from './codeEffect.types';

const TILE_CELLS = 26;
const CELL_SIZE = 16;
const TILE_SIZE = TILE_CELLS * CELL_SIZE;
const TILE_PIXEL_RATIO = 2;
const SPOT_RADIUS = 280;
const IDLE_MILLISECONDS = 1600;
const GLYPHS = '<>/{}[]()=+*;:.,-_#$%&';

function drawCodeTile(): string {
  const tile = createCanvas(TILE_SIZE * TILE_PIXEL_RATIO, TILE_SIZE * TILE_PIXEL_RATIO);
  const context = getCanvasContext(tile);
  context.scale(TILE_PIXEL_RATIO, TILE_PIXEL_RATIO);
  context.fillStyle = '#fff';
  centerText(context, `500 12px ${CODE_FONT_FAMILY}`);

  for (let cell = 0; cell < TILE_CELLS ** 2; cell++) {
    context.globalAlpha = 0.25 + Math.random() * 0.75;
    context.fillText(
      pickRandomGlyph(GLYPHS),
      ((cell % TILE_CELLS) + 0.5) * CELL_SIZE,
      (Math.floor(cell / TILE_CELLS) + 0.5) * CELL_SIZE,
    );
  }

  return tile.toDataURL();
}

/*
 * Código que asoma en el fondo alrededor del cursor. El texto va pegado a la página, no a la
 * pantalla: al moverse, el foco lo va descubriendo.
 */
export class CursorCodeEffect implements CodeEffect {
  private readonly host: HTMLElement;
  private readonly activeClassName: string;
  private pointerX = 0;
  private pointerY = 0;
  private frameId = 0;
  private idleTimeoutId: ReturnType<typeof setTimeout> | undefined;

  constructor(host: HTMLElement, activeClassName: string) {
    this.host = host;
    this.activeClassName = activeClassName;
    host.style.backgroundImage = `url(${drawCodeTile()})`;
    host.style.backgroundSize = `${TILE_SIZE}px`;

    window.addEventListener('pointermove', this.followPointer, { passive: true });
    window.addEventListener('scroll', this.requestFrame, { passive: true });
  }

  destroy(): void {
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.idleTimeoutId);
    window.removeEventListener('pointermove', this.followPointer);
    window.removeEventListener('scroll', this.requestFrame);
  }

  private readonly followPointer = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;

    this.pointerX = event.clientX;
    this.pointerY = event.clientY;
    this.host.classList.add(this.activeClassName);
    clearTimeout(this.idleTimeoutId);
    this.idleTimeoutId = setTimeout(() => {
      this.host.classList.remove(this.activeClassName);
    }, IDLE_MILLISECONDS);
    this.requestFrame();
  };

  private readonly requestFrame = (): void => {
    this.frameId ||= requestAnimationFrame(this.moveSpot);
  };

  private readonly moveSpot = (): void => {
    const { host, pointerX, pointerY } = this;
    this.frameId = 0;
    host.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
    host.style.backgroundPosition = `${SPOT_RADIUS - pointerX}px ${SPOT_RADIUS - pointerY - window.scrollY}px`;
  };
}
