import { useEffect, useRef } from 'react';
import type { WorkMediaAsset } from '@/data/works/types';

interface WorkMediaProps {
  media?: WorkMediaAsset;
  fallbackGradient: string;
  altFallback?: string;
  className?: string;
  showGrid?: boolean;
  gridSize?: number;
  priority?: boolean;
}

function getVideoMimeType(src: string): string {
  const clean = src.split('?')[0].toLowerCase();
  if (clean.endsWith('.webm')) return 'video/webm';
  if (clean.endsWith('.mp4')) return 'video/mp4';
  if (clean.endsWith('.ogg') || clean.endsWith('.ogv')) return 'video/ogg';
  return 'video/mp4';
}

/**
 * Shared media renderer for floating cards, filmstrip thumbnails,
 * and modal hero/curtain/gallery frames.
 * Videos automatically play only while near/inside the viewport and pause off-screen.
 */
export default function WorkMedia({
  media,
  fallbackGradient,
  altFallback = '',
  className = '',
  showGrid = true,
  gridSize = 28,
  priority = false,
}: WorkMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const objectPosition = media?.objectPosition ?? 'center';

  useEffect(() => {
    const video = videoRef.current;
    if (!video || media?.type !== 'video') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px', threshold: 0.01 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [media?.type, media?.src]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ background: fallbackGradient }}
    >
      {media?.type === 'image' && (
        <img
          src={media.src}
          alt={media.alt ?? altFallback}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover select-none"
          style={{ objectPosition }}
        />
      )}

      {media?.type === 'video' && (
        <video
          ref={videoRef}
          src={media.fallbackSrc ? undefined : media.src}
          poster={media.poster}
          loop
          muted
          playsInline
          preload={priority ? 'auto' : 'none'}
          aria-label={media.alt ?? altFallback}
          className="w-full h-full object-cover select-none"
          style={{ objectPosition }}
        >
          {media.fallbackSrc && (
            <>
              <source src={media.src} type={getVideoMimeType(media.src)} />
              <source src={media.fallbackSrc} type={getVideoMimeType(media.fallbackSrc)} />
            </>
          )}
        </video>
      )}

      {!media && showGrid && (
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)',
            backgroundSize: `${gridSize}px ${gridSize}px`,
          }}
        />
      )}
    </div>
  );
}
