import avif1120Url from '@/assets/portrait/ander-1120.avif';
import webp1120Url from '@/assets/portrait/ander-1120.webp';
import avif1400Url from '@/assets/portrait/ander-1400.avif';
import webp1400Url from '@/assets/portrait/ander-1400.webp';
import avif560Url from '@/assets/portrait/ander-560.avif';
import webp560Url from '@/assets/portrait/ander-560.webp';
import avif840Url from '@/assets/portrait/ander-840.avif';
import webp840Url from '@/assets/portrait/ander-840.webp';

export const PORTRAIT_WIDTH = 1400;
export const PORTRAIT_HEIGHT = 1766;

/* El navegador descarga solo el tamaño que necesita, y en AVIF si lo entiende. */
export const PORTRAIT_AVIF_SOURCES = `${avif560Url} 560w, ${avif840Url} 840w, ${avif1120Url} 1120w, ${avif1400Url} 1400w`;
export const PORTRAIT_WEBP_SOURCES = `${webp560Url} 560w, ${webp840Url} 840w, ${webp1120Url} 1120w, ${webp1400Url} 1400w`;
export const PORTRAIT_FALLBACK_URL = webp1120Url;

/*
 * Ancho del retrato en cada diseño. El de la portada se repite en la precarga de index.html: si no
 * coinciden, el navegador puede descargar dos tamaños.
 */
export const HERO_PORTRAIT_SIZES =
  '(width > 1000px) and (aspect-ratio > 11/10) min(68.2vh, 750px), (width >= 600px) min(74vw, 66vh), min(94vw, 640px)';
export const ABOUT_PORTRAIT_SIZES = '(width > 860px) min(41vw, 80vh), min(92vw, 460px)';
