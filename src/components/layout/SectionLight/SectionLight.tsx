import type { SectionLightPlacement } from './SectionLight.types';
import styles from './SectionLight.module.css';
import { buildLightStyle } from './SectionLight.helper';

interface SectionLightProps {
  placement: SectionLightPlacement;
}

/* Foco suave detrás de una sección: la luz plateada de la portada sigue por toda la página. */
export function SectionLight({ placement }: SectionLightProps) {
  return <div aria-hidden="true" className={styles.light} style={buildLightStyle(placement)} />;
}
