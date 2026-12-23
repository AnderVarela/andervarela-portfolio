import type { ProjectMedia } from '@/content/projects';
import { joinClassNames } from '@/utils/classNames';

import styles from './ProjectFigure.module.css';

interface ProjectFigureProps {
  media: ProjectMedia;
  /* La imagen se ve entera, en lugar de recortarse a la proporción de la galería. */
  hasNaturalHeight?: boolean;
}

export function ProjectFigure({ media, hasNaturalHeight = false }: ProjectFigureProps) {
  const mediaClassName = joinClassNames(styles.media, !hasNaturalHeight && styles.cropped);

  return (
    <figure>
      {media.videoUrl ? (
        <video
          src={media.videoUrl}
          poster={media.imageUrl}
          aria-label={media.description}
          className={mediaClassName}
          preload="metadata"
          controls
          loop
          muted
          playsInline
        />
      ) : (
        // El pie ya describe la imagen: repetirlo en el texto alternativo lo leería dos veces.
        <img
          src={media.imageUrl}
          alt=""
          loading={hasNaturalHeight ? 'eager' : 'lazy'}
          decoding="async"
          className={mediaClassName}
        />
      )}
      <figcaption className={styles.caption}>{media.description}</figcaption>
    </figure>
  );
}
