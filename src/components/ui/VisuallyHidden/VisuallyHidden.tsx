import styles from './VisuallyHidden.module.css';

interface VisuallyHiddenProps {
  label: string;
}

/* Texto que no se ve pero que los lectores de pantalla sí leen. */
export function VisuallyHidden({ label }: VisuallyHiddenProps) {
  return <span className={styles.visuallyHidden}>{label}</span>;
}
