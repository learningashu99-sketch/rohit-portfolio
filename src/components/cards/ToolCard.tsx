import React from 'react';
import { ToolItem } from '../../types';
import { useIsMobile } from '../../hooks/useIsMobile';

interface ToolCardProps {
  tool: ToolItem;
  position: 'center' | 'left' | 'right' | 'hidden';
  onClick?: () => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  position,
  onClick,
}) => {
  const isCenter = position === 'center';
  const isLeft = position === 'left';
  const isRight = position === 'right';
  const isMobile = useIsMobile(768);

  // Full, high-fidelity official brand logos
  const renderToolLogo = () => {
    switch (tool.id) {
      case 'premiere-pro':
        return (
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg shadow-indigo-950/60 border border-[#9999ff]/30 flex-shrink-0 group-hover:scale-105 transition-transform">
            <svg
              className="w-full h-full"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Adobe Premiere Pro Logo"
            >
              <rect width="64" height="64" rx="14" fill="#00005b" />
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="12"
                stroke="#9999ff"
                strokeWidth="2.5"
                strokeOpacity="0.85"
              />
              <text
                x="14"
                y="43"
                fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
                fontSize="29"
                fontWeight="900"
                fill="#9999ff"
                letterSpacing="-1.5"
              >
                Pr
              </text>
            </svg>
          </div>
        );
      case 'after-effects':
        return (
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg shadow-purple-950/60 border border-[#d291ff]/30 flex-shrink-0 group-hover:scale-105 transition-transform">
            <svg
              className="w-full h-full"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Adobe After Effects Logo"
            >
              <rect width="64" height="64" rx="14" fill="#1f003b" />
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="12"
                stroke="#d291ff"
                strokeWidth="2.5"
                strokeOpacity="0.85"
              />
              <text
                x="13"
                y="43"
                fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
                fontSize="29"
                fontWeight="900"
                fill="#d291ff"
                letterSpacing="-1.5"
              >
                Ae
              </text>
            </svg>
          </div>
        );
      case 'davinci-resolve':
        return (
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg shadow-purple-950/60 border border-white/15 flex-shrink-0 bg-[#0d0d18] group-hover:scale-105 transition-transform">
            <svg
              className="w-full h-full"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="DaVinci Resolve Logo"
            >
              <rect width="64" height="64" rx="14" fill="#0d0d18" />
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="12"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1.5"
              />
              <g transform="translate(32, 32)">
                <circle
                  r="20"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                  fill="none"
                />
                {/* Red Blade */}
                <path
                  d="M0 -20 C 10 -10, 8 0, 0 0 C -4 -9, -4 -16, 0 -20 Z"
                  fill="#FF334B"
                />
                {/* Green Blade */}
                <path
                  d="M17 10 C 8 13, 0 0, 0 0 C 8 -5, 14 -1, 17 10 Z"
                  fill="#00D66C"
                />
                {/* Blue Blade */}
                <path
                  d="M-17 10 C -8 13, 0 0, 0 0 C -8 -5, -14 -1, -17 10 Z"
                  fill="#2E7CF6"
                />
                <circle r="4" fill="#FFFFFF" />
              </g>
            </svg>
          </div>
        );
      case 'photoshop':
        return (
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg shadow-sky-950/60 border border-[#31a8ff]/30 flex-shrink-0 group-hover:scale-105 transition-transform">
            <svg
              className="w-full h-full"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Adobe Photoshop Logo"
            >
              <rect width="64" height="64" rx="14" fill="#001e36" />
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="12"
                stroke="#31a8ff"
                strokeWidth="2.5"
                strokeOpacity="0.85"
              />
              <text
                x="14"
                y="43"
                fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
                fontSize="29"
                fontWeight="900"
                fill="#31a8ff"
                letterSpacing="-1.5"
              >
                Ps
              </text>
            </svg>
          </div>
        );
      case 'audition-sound':
        return (
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg shadow-teal-950/60 border border-[#00e5c7]/30 flex-shrink-0 group-hover:scale-105 transition-transform">
            <svg
              className="w-full h-full"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Adobe Audition Logo"
            >
              <rect width="64" height="64" rx="14" fill="#002621" />
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="12"
                stroke="#00e5c7"
                strokeWidth="2.5"
                strokeOpacity="0.85"
              />
              <text
                x="13"
                y="43"
                fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
                fontSize="29"
                fontWeight="900"
                fill="#00e5c7"
                letterSpacing="-1.5"
              >
                Au
              </text>
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-14 h-14 rounded-2xl bg-[#141424] border border-white/10 flex items-center justify-center">
            <span className="font-bold text-sm text-purple-400">FX</span>
          </div>
        );
    }
  };

  // 3-card positioning classes
  let transformClasses = 'opacity-0 pointer-events-none scale-75 z-0';
  if (isCenter) {
    transformClasses =
      'translate-x-0 scale-100 opacity-100 z-20 shadow-[0_0_50px_rgba(139,92,246,0.22)] border-purple-500/50 bg-[#0f0f1c]';
  } else if (isLeft) {
    transformClasses =
      '-translate-x-[65%] sm:-translate-x-[60%] lg:-translate-x-[55%] scale-[0.88] opacity-45 hover:opacity-70 z-10 border-white/[0.08] bg-[#0a0a12]/90 cursor-pointer';
  } else if (isRight) {
    transformClasses =
      'translate-x-[65%] sm:translate-x-[60%] lg:translate-x-[55%] scale-[0.88] opacity-45 hover:opacity-70 z-10 border-white/[0.08] bg-[#0a0a12]/90 cursor-pointer';
  }

  return (
    <div
      onClick={!isCenter ? onClick : undefined}
      className={`absolute w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[460px] rounded-3xl p-6 sm:p-8 border ${
        isMobile ? '' : 'backdrop-blur-xl'
      } transition-all duration-500 ease-out select-none flex flex-col justify-between overflow-hidden group ${transformClasses}`}
      style={{ minHeight: '360px' }}
      aria-hidden={!isCenter}
    >
      {/* Ambient Gradient Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/15 via-transparent to-black/70 pointer-events-none" />

      {/* Top Header: Category Badge & Official Tool Logo */}
      <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-purple-950/70 border border-purple-500/30 text-purple-300">
          {tool.category}
        </span>

        {renderToolLogo()}
      </div>

      {/* Middle Content: Tool Name & Tagline */}
      <div className="relative z-10 my-3">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-100 font-heading tracking-tight mb-2">
          {tool.name}
        </h3>

        {tool.tagline && (
          <p className="text-xs sm:text-sm font-mono text-purple-400 mb-3 tracking-wide">
            {tool.tagline}
          </p>
        )}

        <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
          {tool.description}
        </p>
      </div>

      {/* Bottom Info: Workflow Role */}
      <div className="relative z-10 mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between">
        <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
          Workflow Function
        </span>
        <span className="text-xs font-semibold text-purple-300">
          {tool.workflowRole || 'Post-Production'}
        </span>
      </div>
    </div>
  );
};
