import React, { useRef, useEffect, useState } from 'react';
import { VideoItem } from '../../types';
import { useIsMobile } from '../../hooks/useIsMobile';
import { Play, Pause, Film } from 'lucide-react';

interface VideoCardProps {
  video: VideoItem;
  position: 'center' | 'left' | 'right';
  isInView?: boolean;
  onClick?: () => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  position,
  isInView = true,
  onClick,
}) => {
  const isCenter = position === 'center';
  const isLeft = position === 'left';
  const isRight = position === 'right';

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isMobile = useIsMobile(768);

  // Synchronize playback with center active state AND viewport visibility
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !video.videoUrl) return;

    let isCancelled = false;

    if (isCenter && isInView) {
      videoEl.muted = true;
      videoEl.defaultMuted = true;

      const attemptPlay = () => {
        if (isCancelled || !videoEl) return;
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              if (!isCancelled) setIsPlaying(true);
            })
            .catch((err: Error) => {
              if (err.name !== 'AbortError') {
                setIsPlaying(false);
              }
            });
        }
      };

      if (videoEl.readyState >= 2) {
        attemptPlay();
      } else {
        const handleCanPlay = () => {
          attemptPlay();
          videoEl.removeEventListener('canplay', handleCanPlay);
        };
        videoEl.addEventListener('canplay', handleCanPlay, { once: true });
      }
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }

    return () => {
      isCancelled = true;
    };
  }, [isCenter, isInView, video.videoUrl]);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isCenter) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      videoEl.muted = true;
      videoEl.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  // 3-card positioning classes for center-dominant cinematic carousel
  let transformClasses = '';
  if (isCenter) {
    transformClasses =
      'translate-x-0 scale-100 opacity-100 z-20 shadow-[0_0_50px_rgba(139,92,246,0.24)] border-purple-500/50 bg-[#0f0f1c]';
  } else if (isLeft) {
    transformClasses =
      '-translate-x-[68%] sm:-translate-x-[62%] lg:-translate-x-[56%] scale-[0.88] opacity-45 hover:opacity-70 z-10 border-white/[0.08] bg-[#0a0a12]/90 cursor-pointer';
  } else if (isRight) {
    transformClasses =
      'translate-x-[68%] sm:translate-x-[62%] lg:translate-x-[56%] scale-[0.88] opacity-45 hover:opacity-70 z-10 border-white/[0.08] bg-[#0a0a12]/90 cursor-pointer';
  }

  return (
    <div
      onClick={!isCenter ? onClick : undefined}
      className={`absolute w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[560px] xl:max-w-[620px] rounded-3xl p-5 sm:p-7 border ${
        isMobile ? '' : 'backdrop-blur-xl'
      } transition-all duration-500 ease-out select-none flex flex-col justify-between overflow-hidden group ${transformClasses}`}
      style={{ minHeight: '400px' }}
      aria-hidden={!isCenter}
    >
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/15 via-transparent to-black/70 pointer-events-none" />

      {/* Top Header: Category & Format Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-purple-950/70 border border-purple-500/30 text-purple-300">
          <Film className="w-3 h-3 text-purple-400" />
          <span>{video.category}</span>
        </span>

        {video.aspectRatio && (
          <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.06]">
            {video.aspectRatio}
          </span>
        )}
      </div>

      {/* Center Cinematic Media Area */}
      <div
        onClick={isCenter ? handleTogglePlay : undefined}
        className="relative z-10 my-2 rounded-2xl bg-[#080811] border border-white/[0.08] flex items-center justify-center overflow-hidden aspect-[16/9] group-hover:border-purple-500/40 transition-colors shadow-inner cursor-pointer"
      >
        {video.videoUrl ? (
          <>
            {/* Native Clean Video Element with Preserved Aspect Ratio */}
            <video
              ref={videoRef}
              src={video.videoUrl}
              poster={video.posterUrl}
              muted
              loop
              playsInline
              preload={isCenter ? 'auto' : (isMobile ? 'none' : 'metadata')}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className={`absolute inset-0 m-auto ${
                video.aspectRatio === '9:16'
                  ? 'h-full aspect-[9/16] object-cover rounded-lg shadow-2xl border border-white/10'
                  : 'w-full h-full object-cover'
              } opacity-85 group-hover:opacity-100 transition-opacity`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1c]/90 via-transparent to-transparent pointer-events-none" />

            {/* Play/Pause Control Overlay Button */}
            {isCenter ? (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
                className="relative z-20 w-12 h-12 rounded-full bg-purple-600/85 hover:bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-950/80 border border-purple-400/40 hover:scale-110 transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>
            ) : (
              <div className="relative z-10 w-10 h-10 rounded-full bg-purple-900/60 text-purple-300 flex items-center justify-center border border-purple-500/30">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
            )}
          </>
        ) : (
          <div className="relative inset-0 w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#121222] to-[#0a0a12]">
            <span className="text-sm font-bold text-slate-300 mb-1">
              {video.title}
            </span>
            <span className="text-xs font-mono text-purple-400">
              {video.category}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Info: Title & Concise One-Line Description */}
      <div className="relative z-10 mt-3 pt-3 border-t border-white/[0.06]">
        <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-slate-100 font-heading tracking-tight mb-1.5 line-clamp-1">
          {video.title}
        </h3>
        {video.description && (
          <p className="text-xs sm:text-sm text-slate-300/90 line-clamp-2 leading-relaxed">
            {video.description}
          </p>
        )}
      </div>
    </div>
  );
};
