import { clamp, easeSmoothly, interpolate } from '@/utils/math';

interface Point {
  x: number;
  y: number;
}

/* Un dibujo que se ve a través de la lente. */
export interface LensPart {
  host: HTMLElement;
  isPortrait: boolean;
  isHeroPortrait: boolean;
}

interface PointerState extends Point {
  movedAt: number;
  isTouch: boolean;
}

/* Tiempos, en segundos desde que la sección se ve por primera vez. */
const INTRO_START = 0.45;
const INTRO_LENGTH = 1.9;
const WELCOME_TOUR_START = 2.4;
const WELCOME_TOUR_LENGTH = 7;
/* Sin cursor, la cara asoma cada cierto tiempo entre el código. */
const PEEK_PERIOD = 9;
const PEEK_START = 3.5;
const PEEK_LENGTH = 5;
const TOUCH_HOLD_MILLISECONDS = 1400;

const lensBySection = new WeakMap<Element, CodeLens>();

function locateIn(rectangle: DOMRect, horizontal: number, vertical: number): Point {
  return {
    x: rectangle.left + rectangle.width * horizontal,
    y: rectangle.top + rectangle.height * vertical,
  };
}

/*
 * La lente que descubre el código (o la foto que hay debajo). Cada sección tiene una, compartida
 * por todos sus dibujos: sigue al cursor y, si no lo hay, da un paseo por su cuenta.
 */
export class CodeLens {
  x = 0;
  y = 0;
  radius = 0;
  /* Avance de la aparición inicial, de 0 a algo más de 1. */
  introProgress = 0;
  /* Pantallas que se ha desplazado la sección hacia arriba. */
  scrolledScreens = 0;

  private readonly section: Element;
  private readonly parts = new Set<LensPart>();
  private pointer: PointerState | null = null;
  private hasBeenTouched = false;
  private hasBeenSeen = false;
  private startedAt = performance.now();
  private updatedAt = 0;
  private idleSince = 0;

  constructor(section: HTMLElement) {
    this.section = section;
    const trackPointer = (event: PointerEvent): void => {
      this.pointer = {
        x: event.clientX,
        y: event.clientY,
        movedAt: performance.now(),
        isTouch: event.pointerType !== 'mouse',
      };
      this.hasBeenTouched = true;
    };

    section.addEventListener('pointermove', trackPointer, { passive: true });
    section.addEventListener('pointerdown', trackPointer, { passive: true });
    section.addEventListener('pointerleave', () => {
      this.pointer = null;
    });
  }

  static of(section: HTMLElement): CodeLens {
    const existingLens = lensBySection.get(section);
    if (existingLens) return existingLens;

    const lens = new CodeLens(section);
    lensBySection.set(section, lens);
    return lens;
  }

  add(part: LensPart): void {
    this.parts.add(part);
  }

  remove(part: LensPart): void {
    this.parts.delete(part);
  }

  /* La aparición empieza cuando la sección se ve, no cuando se carga la página. */
  markAsSeen(): void {
    if (this.hasBeenSeen) return;
    this.hasBeenSeen = true;
    this.startedAt = performance.now();
  }

  /* Avanza un fotograma. Lo llaman todos los dibujos, pero solo cuenta la primera vez. */
  update(now: number): void {
    if (now === this.updatedAt) return;
    this.updatedAt = now;

    const sectionRectangle = this.section.getBoundingClientRect();
    const elapsed = (now - this.startedAt) / 1000;
    const baseRadius = clamp(sectionRectangle.width * 0.085, 72, 125);
    this.introProgress = clamp((elapsed - INTRO_START) / INTRO_LENGTH) * 1.02;
    this.scrolledScreens = -sectionRectangle.top / window.innerHeight;

    const target = this.resolveTarget(now, elapsed, baseRadius);
    const { x, y, radius } = target ?? { x: this.x, y: this.y, radius: 0 };
    if (this.radius < 1) {
      this.x = x;
      this.y = y;
    }

    const speed = Math.hypot(x - this.x, y - this.y);
    const stretchedRadius = radius ? radius + Math.min(baseRadius * 0.4, speed * 0.3) : 0;
    this.x = interpolate(this.x, x, 0.16);
    this.y = interpolate(this.y, y, 0.16);
    this.radius = interpolate(this.radius, stretchedRadius, 0.11);
  }

  private resolveTarget(
    now: number,
    elapsed: number,
    baseRadius: number,
  ): (Point & { radius: number }) | null {
    const { pointer } = this;
    if (pointer && !pointer.isTouch) this.idleSince = 0;
    if (pointer && !(pointer.isTouch && now - pointer.movedAt > TOUCH_HOLD_MILLISECONDS)) {
      return { x: pointer.x, y: pointer.y, radius: baseRadius };
    }

    const tourProgress = (elapsed - WELCOME_TOUR_START) / WELCOME_TOUR_LENGTH;
    if (!this.hasBeenTouched && tourProgress > 0 && tourProgress < 1) {
      const tourPoint = this.locateTourPoint(tourProgress);
      return tourPoint && { ...tourPoint, radius: baseRadius * 0.92 };
    }

    const peekPoint = this.locatePeekPoint(elapsed);
    return peekPoint && { ...peekPoint, radius: baseRadius * 1.05 };
  }

  private locatePeekPoint(elapsed: number): Point | null {
    this.idleSince ||= elapsed;
    const heroPortrait = [...this.parts].find((part) => part.isHeroPortrait);
    const progress = (((elapsed - this.idleSince) % PEEK_PERIOD) - PEEK_START) / PEEK_LENGTH;
    if (!heroPortrait || progress <= 0 || progress >= 1) return null;

    return locateIn(
      heroPortrait.host.getBoundingClientRect(),
      0.5 + 0.1 * Math.sin(progress * 6.3),
      0.44 - 0.17 * Math.sin(progress * 3.14),
    );
  }

  /* En la portada recorre el nombre, la cara y la corbata; un dibujo suelto lo cruza una vez. */
  private locateTourPoint(progress: number): Point | null {
    const parts = [...this.parts];
    const portrait = parts.find((part) => part.isPortrait);
    const words = parts.filter((part) => !part.isPortrait);
    const [firstWord] = words;

    if (!portrait) {
      return firstWord
        ? locateIn(
            firstWord.host.getBoundingClientRect(),
            progress * 1.1 - 0.05,
            0.5 + 0.12 * Math.sin(progress * 9),
          )
        : null;
    }

    const portraitRectangle = portrait.host.getBoundingClientRect();
    if (!firstWord) {
      return locateIn(
        portraitRectangle,
        0.5 + 0.3 * Math.sin(progress * 7),
        0.62 - 0.34 * progress,
      );
    }

    const [firstRectangle, secondRectangle] = words
      .map((word) => (word.host.parentElement ?? word.host).getBoundingClientRect())
      .sort((first, second) => first.left - second.left || first.top - second.top);
    if (!firstRectangle || !secondRectangle) return null;

    const stops = [
      locateIn(firstRectangle, 0.2, 0.5),
      locateIn(firstRectangle, 0.8, 0.5),
      locateIn(portraitRectangle, 0.5, 0.3),
      locateIn(secondRectangle, 0.25, 0.5),
      locateIn(secondRectangle, 0.85, 0.5),
      locateIn(portraitRectangle, 0.52, 0.62),
    ];
    const position = progress * (stops.length - 1);
    const stopIndex = Math.min(stops.length - 2, Math.floor(position));
    const [start, end] = stops.slice(stopIndex, stopIndex + 2);
    if (!start || !end) return null;

    const ratio = easeSmoothly(position - stopIndex);
    return { x: interpolate(start.x, end.x, ratio), y: interpolate(start.y, end.y, ratio) };
  }
}
