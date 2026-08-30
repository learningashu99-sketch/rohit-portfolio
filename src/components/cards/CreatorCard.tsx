import React, { useRef, useEffect, useState } from 'react';
import { Creator } from '../../types';
import { useIsMobile } from '../../hooks/useIsMobile';
import { Play, Pause } from 'lucide-react';

interface CreatorCardProps {
  creator: Creator;
  position: 'center' | 'left' | 'right';
  isInView?: boolean;
  onClick?: () => void;
}

export const CreatorCard: React.FC<CreatorCardProps> = ({
  creator,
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

  // Synchronize playback with center active position AND viewport visibility
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !creator.videoUrl) return;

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
  }, [isCenter, isInView, creator.videoUrl]);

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

  // 3-card positioning classes
  let transformClasses = '';
  if (isCenter) {
    transformClasses =
      'translate-x-0 scale-100 opacity-100 z-20 shadow-[0_0_50px_rgba(139,92,246,0.22)] border-purple-500/50 bg-[#0f0f1c]';
  } else if (isLeft) {
    transformClasses =
      '-translate-x-[65%] sm:-translate-x-[60%] lg:-translate-x-[55%] scale-[0.88] opacity-50 hover:opacity-75 z-10 border-white/[0.08] bg-[#0a0a12]/90 cursor-pointer';
  } else if (isRight) {
    transformClasses =
      'translate-x-[65%] sm:translate-x-[60%] lg:translate-x-[55%] scale-[0.88] opacity-50 hover:opacity-75 z-10 border-white/[0.08] bg-[#0a0a12]/90 cursor-pointer';
  }

  return (
    <div
      onClick={!isCenter ? onClick : undefined}
      className={`absolute w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] rounded-3xl p-6 sm:p-7 border ${
        isMobile ? '' : 'backdrop-blur-xl'
      } transition-all duration-500 ease-out select-none flex flex-col justify-between overflow-hidden group ${transformClasses}`}
      style={{ minHeight: '380px' }}
      aria-hidden={!isCenter}
    >
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-transparent to-black/60 pointer-events-none" />

      {/* Top Header: Creator Name & Category Tag */}
      <div className="relative z-10 mb-3">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100 font-heading tracking-tight">
            {creator.name}
          </h3>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase bg-purple-950/60 border border-purple-500/30 text-purple-300 whitespace-nowrap">
            {creator.category}
          </span>
        </div>
      </div>

      {/* Middle Media Area: Real Video Preview or Official Brand Visual */}
      <div className="relative z-10 my-2 rounded-2xl bg-[#141424] border border-white/[0.08] flex items-center justify-center text-center overflow-hidden aspect-[16/9] group-hover:border-purple-500/40 transition-colors shadow-inner">
        {creator.videoUrl ? (
          <>
            <video
              ref={videoRef}
              src={creator.videoUrl}
              poster={creator.posterUrl}
              muted
              loop
              playsInline
              preload={isCenter ? 'auto' : (isMobile ? 'none' : 'metadata')}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1c]/90 via-transparent to-transparent pointer-events-none" />

            {/* Play/Pause Indicator Button */}
            {isCenter ? (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? `Pause preview for ${creator.name}` : `Play preview for ${creator.name}`}
                className="relative z-20 w-11 h-11 rounded-full bg-purple-600/85 hover:bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-950/80 border border-purple-400/40 hover:scale-110 transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>
            ) : (
              <div className="relative z-10 w-10 h-10 rounded-full bg-purple-900/60 text-purple-300 flex items-center justify-center border border-purple-500/30">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </div>
            )}
          </>
        ) : creator.logoUrl ? (
          /* Official Brand Visual Container (e.g., Seekho) */
          <div className="relative inset-0 w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#1a1433]/80 via-[#100e21] to-[#0a0a14]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18)_0%,transparent_70%)] pointer-events-none" />
            <img
              src={creator.logoUrl}
              alt={`${creator.name} Official Brand`}
              className="relative z-10 max-h-14 sm:max-h-16 w-auto object-contain filter drop-shadow-[0_4px_16px_rgba(139,92,246,0.35)]"
            />
            <div className="relative z-10 mt-3 text-[11px] font-mono tracking-widest text-purple-300/80 uppercase">
              Official Partner Content
            </div>
          </div>
        ) : (
          <div className="relative inset-0 w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#121222] to-[#0a0a12]">
            <span className="text-sm font-bold text-slate-300 mb-1">
              {creator.name}
            </span>
            <span className="text-xs font-mono text-purple-400">
              {creator.category}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Info: Editorial Focus & Pacing */}
      <div className="relative z-10 mt-2 pt-3 border-t border-white/[0.06]">
        {creator.description && (
          <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
            {creator.description}
          </p>
        )}
      </div>
    </div>
  );
};
