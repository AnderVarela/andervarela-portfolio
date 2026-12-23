import styles from './TagList.module.css';

interface TagListProps {
  labels: readonly string[];
}

export function TagList({ labels }: TagListProps) {
  return (
    <ul className={styles.tagList}>
      {labels.map((label) => (
        <li key={label} className={styles.tag}>
          {label}
        </li>
      ))}
    </ul>
  );
}
