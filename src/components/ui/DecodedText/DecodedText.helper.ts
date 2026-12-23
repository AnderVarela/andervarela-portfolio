import { useEffect, useRef, type RefObject } from 'react';

import { pickRandomGlyph } from '@/effects/canvas.helper';
import { prefersReducedMotion } from '@/utils/mediaPreferences';

const CODE_GLYPHS = '<>/{}#*+=';
const BASE_MILLISECONDS = 420;
const MILLISECONDS_PER_LETTER = 26;
const VISIBLE_MARGIN = '0px 0px -8% 0px';

/* El texto a medio descifrar: las primeras letras ya son las buenas y el resto, código. */
export function scrambleText(text: string, progress: number): string {
  const glyphs = text.replace(/\s/g, '') + CODE_GLYPHS;
  const decodedRatio = progress * 1.25 - 0.25;

  return Array.from(text, (letter, index) =>
    letter === ' ' || index / text.length < decodedRatio ? letter : pickRandomGlyph(glyphs),
  ).join('');
}

/* Cambia el texto directamente en el DOM: son decenas de fotogramas que React no necesita ver. */
function decodeText(textNode: Text): () => void {
  const text = textNode.data;
  const duration = BASE_MILLISECONDS + text.length * MILLISECONDS_PER_LETTER;
  const startedAt = performance.now();
  let frameId = requestAnimationFrame(function showNextFrame(now) {
    const progress = (now - startedAt) / duration;
    textNode.data = progress >= 1 ? text : scrambleText(text, progress);
    if (progress < 1) frameId = requestAnimationFrame(showNextFrame);
  });

  return () => {
    cancelAnimationFrame(frameId);
    textNode.data = text;
  };
}

export function useDecodedText(): RefObject<HTMLSpanElement | null> {
  const textReference = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = textReference.current;
    const textNode = element?.firstChild;
    const canAnimate = typeof IntersectionObserver !== 'undefined' && !prefersReducedMotion();
    if (!element || !(textNode instanceof Text) || !canAnimate) return undefined;

    let stopDecoding: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        stopDecoding = decodeText(textNode);
      },
      { rootMargin: VISIBLE_MARGIN },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      stopDecoding?.();
    };
  }, []);

  return textReference;
}
