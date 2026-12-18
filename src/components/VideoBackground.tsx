'use client';

import { useEffect, useRef } from 'react';
import styles from './VideoBackground.module.css';

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // React's muted prop is applied too late for autoplay in some browsers —
    // set it imperatively before attempting playback.
    video.muted = true;
    video.playbackRate = 0.5;

    const tryPlay = () => {
      video.play().catch(() => {});
    };

    tryPlay();
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    document.addEventListener('visibilitychange', tryPlay);
    return () => {
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', tryPlay);
    };
  }, []);

  return (
    <div className={styles.bg} aria-hidden="true">
      <video
        ref={videoRef}
        className={styles.video}
        src="/Background_Loop_2K_5s.mp4"
        poster="/Background.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className={styles.veil} />
    </div>
  );
}
