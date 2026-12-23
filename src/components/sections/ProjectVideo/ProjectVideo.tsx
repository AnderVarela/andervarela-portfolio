import { Icon } from '@/components/ui/Icon/Icon';
import { IconNames, IconSizes } from '@/components/ui/Icon/Icon.types';
import { useTranslation } from '@/i18n/useTranslation';

import { useVideoPlayback } from './ProjectVideo.helper';
import styles from './ProjectVideo.module.css';

interface ProjectVideoProps {
  videoUrl: string;
  posterUrl: string;
  description: string;
}

/* Vídeo sin sonido que se reproduce solo mientras se ve, con botón para pararlo. */
export function ProjectVideo({ videoUrl, posterUrl, description }: ProjectVideoProps) {
  const translation = useTranslation();
  const { videoReference, isPlaying, setIsPlaying, togglePlayback } = useVideoPlayback();

  return (
    <>
      <video
        ref={videoReference}
        src={videoUrl}
        poster={posterUrl}
        aria-label={description}
        className={styles.video}
        preload="metadata"
        loop
        muted
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <button
        type="button"
        aria-label={
          isPlaying ? translation.projects.pauseSimulation : translation.projects.playSimulation
        }
        className={styles.playbackButton}
        onClick={togglePlayback}
      >
        <Icon name={isPlaying ? IconNames.Pause : IconNames.Play} size={IconSizes.Small} />
      </button>
    </>
  );
}
