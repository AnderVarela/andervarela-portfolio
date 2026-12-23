import { useEffect, useRef, useState, type RefObject } from 'react';

import { prefersReducedMotion } from '@/utils/mediaPreferences';

const VISIBLE_RATIO = 0.35;

interface VideoPlayback {
  videoReference: RefObject<HTMLVideoElement | null>;
  isPlaying: boolean;
  setIsPlaying: (isPlaying: boolean) => void;
  togglePlayback: () => void;
}

function playVideo(video: HTMLVideoElement): void {
  video.play().catch(() => {
    // El navegador puede impedir la reproducción automática: queda el botón para iniciarla.
  });
}

/* Reproduce el vídeo al entrar en pantalla, salvo que se haya parado a mano. */
export function useVideoPlayback(): VideoPlayback {
  const videoReference = useRef<HTMLVideoElement>(null);
  const isPausedByUser = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoReference.current;
    if (!video || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) video.pause();
        else if (!isPausedByUser.current && !prefersReducedMotion()) playVideo(video);
      },
      { threshold: VISIBLE_RATIO },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  function togglePlayback(): void {
    const video = videoReference.current;
    if (!video) return;

    isPausedByUser.current = !video.paused;
    if (video.paused) playVideo(video);
    else video.pause();
  }

  return { videoReference, isPlaying, setIsPlaying, togglePlayback };
}
