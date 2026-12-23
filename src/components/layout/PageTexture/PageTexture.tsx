import styles from './PageTexture.module.css';

/* Grano fino sobre el fondo de toda la página, para que los degradados no se vean lisos. */
export function PageTexture() {
  return <div aria-hidden="true" className={styles.texture} />;
}
