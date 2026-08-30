import React, { useRef, useState, useEffect } from 'react';
import { ProjectItem } from '../../types';
import { useInView } from '../../hooks/useInView';
import { useIsMobile } from '../../hooks/useIsMobile';
import { Play, Pause, Film } from 'lucide-react';

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  className = '',
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isInView = useInView(cardRef, { threshold: 0.1, rootMargin: '50px 0px' });
  const isMobile = useIsMobile(768);

  // Pause video if card scrolls out of the viewport
  useEffect(() => {
    if (!isInView && isPlaying) {
      const video = videoRef.current;
      if (video && !video.paused) {
        video.pause();
        setIsPlaying(false);
      }
    }
  }, [isInView, isPlaying]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((err: Error) => {
            if (err.name !== 'AbortError') setIsPlaying(false);
          });
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (isMobile) return; // Don't autoplay on hover on mobile touch
    const video = videoRef.current;
    if (video && video.paused) {
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((err: Error) => {
            if (err.name !== 'AbortError') setIsPlaying(false);
          });
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-3xl p-5 sm:p-6 bg-[#0c0c16] border border-white/[0.08] hover:border-purple-500/40 transition-all duration-300 shadow-lg hover:shadow-[0_10px_35px_rgba(139,92,246,0.12)] flex flex-col justify-between overflow-hidden ${className}`}
    >
      {/* Subtle Card Ambient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/10 via-transparent to-black/60 pointer-events-none" />

      {/* Top Header / Meta */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-purple-950/60 border border-purple-500/30 text-purple-300">
          <Film className="w-3 h-3 text-purple-400" />
          <span>{project.category}</span>
        </span>

        {project.aspectRatio && (
          <span className="text-[10px] sm:text-[11px] font-mono text-slate-400 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/[0.06]">
            {project.aspectRatio}
          </span>
        )}
      </div>

      {/* Middle Media Box */}
      <div
        onClick={handleTogglePlay}
        className="relative z-10 my-2 rounded-2xl bg-[#080811] border border-white/[0.06] flex items-center justify-center overflow-hidden aspect-[16/9] group-hover:border-purple-500/30 transition-colors shadow-inner cursor-pointer"
      >
        {project.videoUrl ? (
          <>
            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.posterUrl}
              muted
              loop
              playsInline
              preload={isMobile ? 'none' : 'metadata'}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className={`absolute inset-0 m-auto ${
                project.aspectRatio === '9:16'
                  ? 'h-full aspect-[9/16] object-cover rounded-lg shadow-xl border border-white/10'
                  : 'w-full h-full object-cover'
              } opacity-80 group-hover:opacity-100 transition-opacity`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c16]/90 via-transparent to-transparent pointer-events-none" />

            {/* Play/Pause Overlay Indicator */}
            <div
              className={`relative z-20 w-11 h-11 rounded-full bg-purple-600/85 text-white flex items-center justify-center shadow-lg shadow-purple-950/80 border border-purple-400/40 transition-all duration-300 ${
                isPlaying && !isHovered
                  ? 'opacity-0 scale-90'
                  : 'opacity-100 scale-100 group-hover:scale-110'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </div>
          </>
        ) : (
          <div className="relative inset-0 w-full h-full flex items-center justify-center bg-[#10101c]">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Content: Title, Description, Tools */}
      <div className="relative z-10 mt-3 pt-3 border-t border-white/[0.06]">
        <h3 className="text-base sm:text-lg font-bold text-slate-100 font-heading tracking-tight mb-1.5 group-hover:text-purple-200 transition-colors line-clamp-1">
          {project.title}
        </h3>

        {project.description && (
          <p className="text-xs sm:text-sm text-slate-400 line-clamp-2 leading-relaxed mb-3">
            {project.description}
          </p>
        )}

        {project.tools && project.tools.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tools.map((tool, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono text-purple-300/80 bg-purple-950/40 px-2 py-0.5 rounded-md border border-purple-500/20"
              >
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
