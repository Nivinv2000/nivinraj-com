import React, { useCallback, useEffect, useRef, useState } from 'react';

const BACKGROUND_VIDEO_SRC = '/videos/hero-background-scrub.mp4';
const BACKGROUND_POSTER_SRC = '/videos/hero-background-poster.jpg';
const HERO_BG_COLOR = '#bd0016';
const DEFAULT_POSITION = 0.45;
const MIN_TIME = 0.35;
const END_GUARD_SECONDS = 0.45;

interface BackgroundVideoProps {
  isHeroVisible?: boolean;
}

/**
 * Cursor and touch both map horizontal position to a frame in the hero clip.
 * The scrub asset has an I-frame every six frames, so seeking can keep pace
 * without forcing a decode from the very first frame on every interaction.
 */
export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  isHeroVisible = true,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetPositionRef = useRef(DEFAULT_POSITION);
  const displayedPositionRef = useRef(DEFAULT_POSITION);
  const pendingTimeRef = useRef<number | null>(null);
  const scrubFrameRef = useRef<number>(0);
  const resetFrameRef = useRef<number>(0);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const touchGestureRef = useRef<'scrub' | 'navigate' | null>(null);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  const setPositionFromClientX = useCallback((clientX: number) => {
    targetPositionRef.current = Math.max(0, Math.min(1, clientX / window.innerWidth));
  }, []);

  const resetToDefault = useCallback(() => {
    cancelAnimationFrame(resetFrameRef.current);
    const initialPosition = targetPositionRef.current;
    const startTime = performance.now();

    const animateReset = (now: number) => {
      const progress = Math.min(1, (now - startTime) / 420);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      targetPositionRef.current = initialPosition + (DEFAULT_POSITION - initialPosition) * easedProgress;
      if (progress < 1) resetFrameRef.current = requestAnimationFrame(animateReset);
    };

    resetFrameRef.current = requestAnimationFrame(animateReset);
  }, []);

  const seekToTarget = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const maxTime = Math.max(MIN_TIME, video.duration - END_GUARD_SECONDS);
    const targetTime = MIN_TIME + displayedPositionRef.current * (maxTime - MIN_TIME);

    if (video.seeking) {
      pendingTimeRef.current = targetTime;
      return;
    }

    if (Math.abs(video.currentTime - targetTime) > 0.015) {
      video.currentTime = targetTime;
    }
  }, []);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    const pendingTime = pendingTimeRef.current;
    if (!video || pendingTime === null) return;

    pendingTimeRef.current = null;
    if (Math.abs(video.currentTime - pendingTime) > 0.015) {
      video.currentTime = pendingTime;
    }
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    const maxTime = Math.max(MIN_TIME, video.duration - END_GUARD_SECONDS);
    video.currentTime = MIN_TIME + DEFAULT_POSITION * (maxTime - MIN_TIME);
  }, []);

  useEffect(() => {
    const canUseMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canUseMouse || !isHeroVisible) return;

    const handleMouseMove = (event: MouseEvent) => {
      cancelAnimationFrame(resetFrameRef.current);
      setPositionFromClientX(event.clientX);
    };
    const handleMouseLeave = (event: MouseEvent) => {
      if (event.relatedTarget === null || event.relatedTarget === undefined) resetToDefault();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isHeroVisible, resetToDefault, setPositionFromClientX]);

  useEffect(() => {
    const canUseMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canUseMouse || !isHeroVisible) return;

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      cancelAnimationFrame(resetFrameRef.current);
      touchStartRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      touchGestureRef.current = null;
      setPositionFromClientX(event.touches[0].clientX);
    };
    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      const touch = event.touches[0];
      const deltaX = Math.abs(touch.clientX - touchStartRef.current.x);
      const deltaY = Math.abs(touch.clientY - touchStartRef.current.y);
      if (touchGestureRef.current === null && deltaX + deltaY > 10) {
        touchGestureRef.current = deltaX > deltaY ? 'scrub' : 'navigate';
      }
      if (touchGestureRef.current === 'scrub') {
        event.preventDefault();
        setPositionFromClientX(touch.clientX);
      }
    };
    const handleTouchEnd = () => {
      if (touchGestureRef.current === 'scrub') resetToDefault();
      touchGestureRef.current = null;
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [isHeroVisible, resetToDefault, setPositionFromClientX]);

  useEffect(() => {
    const animateScrub = () => {
      // Intentionally modest easing: responsive to motion without overshooting.
      displayedPositionRef.current +=
        (targetPositionRef.current - displayedPositionRef.current) * 0.22;
      if (isHeroVisible) seekToTarget();
      scrubFrameRef.current = requestAnimationFrame(animateScrub);
    };

    scrubFrameRef.current = requestAnimationFrame(animateScrub);
    return () => {
      cancelAnimationFrame(scrubFrameRef.current);
      cancelAnimationFrame(resetFrameRef.current);
    };
  }, [isHeroVisible, seekToTarget]);

  return (
    <div
      className={`fixed inset-0 z-0 overflow-hidden pointer-events-none select-none transition-opacity duration-500 ease-out ${
        isHeroVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ backgroundColor: HERO_BG_COLOR }}
    >
      <img
        src={BACKGROUND_POSTER_SRC}
        alt=""
        aria-hidden="true"
        className="absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] scale-[1.065] object-cover"
      />
      {videoAvailable && (
        <video
          ref={videoRef}
          src={BACKGROUND_VIDEO_SRC}
          poster={BACKGROUND_POSTER_SRC}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onLoadedData={() => setVideoReady(true)}
          onSeeked={handleSeeked}
          onError={() => setVideoAvailable(false)}
          className={`absolute -inset-px h-[calc(100%+2px)] w-[calc(100%+2px)] scale-[1.065] object-cover transition-opacity duration-200 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

    </div>
  );
};
