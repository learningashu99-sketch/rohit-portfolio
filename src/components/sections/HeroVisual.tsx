import React, { useRef, useEffect } from 'react';
import { useGsapContext } from '../../hooks/useGsapContext';
import { useInView } from '../../hooks/useInView';
import { useIsMobile } from '../../hooks/useIsMobile';
import { gsap } from '../../utils/gsapConfig';

export const HeroVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const frame1Ref = useRef<HTMLDivElement>(null); // 16:9 Master
  const frame2Ref = useRef<HTMLDivElement>(null); // 9:16 Vertical
  const frame3Ref = useRef<HTMLDivElement>(null); // 2.39:1 Anamorphic
  const orbitRingRef = useRef<SVGSVGElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);

  // Video refs
  const videoMasterRef = useRef<HTMLVideoElement>(null);
  const videoVerticalRef = useRef<HTMLVideoElement>(null);
  const videoAnamorphicRef = useRef<HTMLVideoElement>(null);

  const isInView = useInView(containerRef, { threshold: 0.05, rootMargin: '100px 0px' });
  const isMobile = useIsMobile(768);

  // GSAP animation instance references for viewport pausing
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);
  const playheadTweenRef = useRef<gsap.core.Tween | null>(null);
  const ringTweenRef = useRef<gsap.core.Tween | null>(null);

  // Zero-rerender high-performance timecode update loop
  useEffect(() => {
    if (!isInView) return;

    let frame = 18;
    let sec = 24;
    let min = 1;

    const pad = (n: number) => n.toString().padStart(2, '0');

    // Set initial text
    if (timecodeRef.current) {
      timecodeRef.current.textContent = `00:${pad(min)}:${pad(sec)}:${pad(frame)}`;
    }

    const interval = setInterval(() => {
      frame++;
      if (frame >= 24) {
        frame = 0;
        sec++;
        if (sec >= 60) {
          sec = 0;
          min++;
        }
      }
      if (timecodeRef.current) {
        timecodeRef.current.textContent = `00:${pad(min)}:${pad(sec)}:${pad(frame)}`;
      }
    }, 41.67); // ~24 FPS timecode updates without triggering React renders

    return () => clearInterval(interval);
  }, [isInView]);

  // Synchronize video playback with viewport visibility
  useEffect(() => {
    const vMaster = videoMasterRef.current;
    const vVertical = videoVerticalRef.current;
    const vAnamorphic = videoAnamorphicRef.current;

    if (isInView) {
      // Primary Master Video (always plays when in view)
      if (vMaster && vMaster.paused) {
        vMaster.muted = true;
        vMaster.defaultMuted = true;
        vMaster.play().catch(() => {});
      }
      // Secondary videos (Desktop only)
      if (!isMobile) {
        if (vVertical && vVertical.paused) {
          vVertical.muted = true;
          vVertical.defaultMuted = true;
          vVertical.play().catch(() => {});
        }
        if (vAnamorphic && vAnamorphic.paused) {
          vAnamorphic.muted = true;
          vAnamorphic.defaultMuted = true;
          vAnamorphic.play().catch(() => {});
        }
      }
    } else {
      // Pause all when out of viewport
      if (vMaster && !vMaster.paused) vMaster.pause();
      if (vVertical && !vVertical.paused) vVertical.pause();
      if (vAnamorphic && !vAnamorphic.paused) vAnamorphic.pause();
    }
  }, [isInView, isMobile]);

  // Pause / Resume GSAP tweens on viewport visibility changes
  useEffect(() => {
    if (isInView) {
      orbitTweenRef.current?.resume();
      playheadTweenRef.current?.resume();
      ringTweenRef.current?.resume();
    } else {
      orbitTweenRef.current?.pause();
      playheadTweenRef.current?.pause();
      ringTweenRef.current?.pause();
    }
  }, [isInView]);

  // GSAP Orbital Choreography
  useGsapContext(
    (_ctx, isReducedMotion) => {
      if (isReducedMotion) {
        // Reduced Motion: clean static balanced composition
        const frames = [frame1Ref.current, frame2Ref.current, frame3Ref.current];
        frames.forEach((el, index) => {
          if (!el) return;
          const theta = (index * (Math.PI * 2)) / 3;
          const x = Math.sin(theta) * 110;
          const y = -Math.cos(theta) * 20;
          const depthFactor = (Math.cos(theta) + 1) / 2;
          const scale = 0.88 + depthFactor * 0.18;
          el.style.transform = `translate3d(${x}px, ${y}px, 0px) scale(${scale})`;
          el.style.opacity = `${0.65 + depthFactor * 0.35}`;
          el.style.zIndex = `${Math.round(10 + depthFactor * 30)}`;
        });
        return;
      }

      const frames = [frame1Ref.current, frame2Ref.current, frame3Ref.current];
      const orbitState = { angle: 0 };

      // Orbital Revolution Tween
      orbitTweenRef.current = gsap.to(orbitState, {
        angle: Math.PI * 2,
        duration: isMobile ? 18 : 16, // Smooth orbital revolution
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          const currentAngle = orbitState.angle;

          frames.forEach((el, index) => {
            if (!el) return;
            // Space the 3 panels evenly 120 degrees (2*PI/3) apart
            const theta = currentAngle + (index * (Math.PI * 2)) / 3;

            // Parametric orbital coordinates
            const x = Math.sin(theta) * (isMobile ? 85 : 125);
            const y = -Math.cos(theta) * (isMobile ? 18 : 26);
            const depthFactor = (Math.cos(theta) + 1) / 2; // 0 (far back) to 1 (front center)

            const scale = 0.86 + depthFactor * 0.20;
            const opacity = 0.62 + depthFactor * 0.38;
            const zIndex = Math.round(10 + depthFactor * 30);

            if (isMobile) {
              // Mobile Performance Mode: Lightweight 2D/light-3D transform without yaw/pitch thrashing
              el.style.transform = `translate3d(${x}px, ${y}px, 0px) scale(${scale})`;
              el.style.opacity = `${opacity}`;
              el.style.zIndex = `${zIndex}`;

              if (depthFactor > 0.75) {
                el.style.borderColor = 'rgba(139, 92, 246, 0.6)';
              } else {
                el.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              }
            } else {
              // Desktop: Full high-fidelity 3D tangent yaw & pitch
              const rotateY = -Math.sin(theta) * 14;
              const rotateX = Math.cos(theta) * 4;

              el.style.transform = `translate3d(${x}px, ${y}px, 0px) scale(${scale}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
              el.style.opacity = `${opacity}`;
              el.style.zIndex = `${zIndex}`;

              if (depthFactor > 0.75) {
                el.style.borderColor = `rgba(139, 92, 246, ${0.3 + (depthFactor - 0.75) * 1.6})`;
                el.style.boxShadow = `0 0 35px rgba(139, 92, 246, ${0.12 + (depthFactor - 0.75) * 0.5})`;
              } else {
                el.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                el.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.7)';
              }
            }
          });
        },
      });

      // Playhead continuous scrub animation
      playheadTweenRef.current = gsap.to(playheadRef.current, {
        x: '380%',
        duration: 3.2,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: -1,
      });

      // Ambient Orbital Ring rotation
      ringTweenRef.current = gsap.to(orbitRingRef.current, {
        rotate: 360,
        duration: 45,
        ease: 'none',
        repeat: -1,
      });
    },
    containerRef,
    [isMobile]
  );

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[16/11] mx-auto select-none flex items-center justify-center ${
        isMobile ? '' : '[perspective:1200px]'
      }`}
      aria-label="Abstract cinematic video editing motion visual"
    >
      {/* Ambient Deep Glow Field */}
      <div
        className="absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-purple-600/20 via-indigo-600/15 to-transparent blur-[50px] sm:blur-[90px] pointer-events-none -z-10 opacity-40"
        aria-hidden="true"
      />

      {/* Subtle Orbital Light Trail Ellipse */}
      <svg
        ref={orbitRingRef}
        className="absolute w-[115%] sm:w-[120%] h-[115%] sm:h-[120%] pointer-events-none -z-10 opacity-30 origin-center"
        viewBox="0 0 500 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <ellipse
          cx="250"
          cy="175"
          rx="225"
          ry="95"
          stroke="url(#orbitGradient)"
          strokeWidth="1.4"
          strokeDasharray="6 10"
        />
        <defs>
          <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      {/* Frame 3: 2.39:1 Anamorphic Film Ratio Frame */}
      <div
        ref={frame3Ref}
        className={`absolute w-[74%] h-[48%] rounded-xl bg-[#090912]/95 border border-white/[0.08] ${
          isMobile ? '' : 'backdrop-blur-md [transform-style:preserve-3d]'
        } p-3.5 shadow-2xl flex flex-col justify-between overflow-hidden`}
      >
        {/* Background Video (Desktop) or High-Performance Styling (Mobile) */}
        <div className="absolute inset-0 overflow-hidden opacity-40 mix-blend-screen pointer-events-none">
          {!isMobile ? (
            <video
              ref={videoAnamorphicRef}
              src="/videos/coca-cola-239.mp4"
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-tr from-blue-950/40 via-purple-950/20 to-transparent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090912] via-[#090912]/60 to-transparent" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 z-10">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.8)]" />
            <span>2.39:1 ANAMORPHIC</span>
          </span>
          <span className="text-slate-400">4K 24FPS</span>
        </div>

        {/* Dynamic Progress Timeline */}
        <div className="h-1.5 w-full bg-black/50 rounded-full overflow-hidden z-10 relative">
          <div className="h-full w-2/3 bg-gradient-to-r from-blue-500/80 to-purple-500/60 rounded-full animate-pulse" />
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 z-10">
          <span>CINEMATIC SCOPE</span>
          <span className="text-blue-400 font-medium">LOG-C RAW</span>
        </div>
      </div>

      {/* Frame 2: 9:16 Vertical Story Frame */}
      <div
        ref={frame2Ref}
        className={`absolute h-[82%] sm:h-[86%] aspect-[9/16] rounded-2xl bg-[#0c0c16]/95 border border-white/[0.08] ${
          isMobile ? '' : 'backdrop-blur-md [transform-style:preserve-3d]'
        } p-3.5 shadow-2xl flex flex-col justify-between overflow-hidden`}
      >
        {/* Background Vertical Video (Desktop) or High-Performance Styling (Mobile) */}
        <div className="absolute inset-0 overflow-hidden opacity-45 mix-blend-screen pointer-events-none">
          {!isMobile ? (
            <video
              ref={videoVerticalRef}
              src="/videos/harshad-9x16.mp4"
              loop
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-purple-950/40 via-indigo-950/20 to-transparent" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c16] via-[#0c0c16]/50 to-transparent" />
        </div>

        {/* Corner Crop Marks */}
        <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-purple-400/50 pointer-events-none z-10" />
        <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-purple-400/50 pointer-events-none z-10" />
        <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-purple-400/50 pointer-events-none z-10" />
        <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-purple-400/50 pointer-events-none z-10" />

        <div className="flex items-center justify-between text-[10px] font-mono text-purple-300 z-10">
          <span>9:16 VERTICAL</span>
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse shadow-[0_0_6px_rgba(139,92,246,0.9)]" />
        </div>

        {/* Dynamic Rhythm Equalizer Bars */}
        <div className="my-auto space-y-1.5 py-1 z-10">
          <div className="h-1 w-full bg-gradient-to-r from-purple-500/70 via-purple-400/30 to-transparent rounded-full animate-pulse" />
          <div className="h-1 w-4/5 bg-gradient-to-r from-indigo-500/60 via-purple-500/30 to-transparent rounded-full" />
          <div className="h-1 w-3/5 bg-gradient-to-r from-purple-500/50 to-transparent rounded-full" />
        </div>

        <div className="text-[9px] font-mono text-slate-300 flex items-center justify-between z-10">
          <span>RETENTION CUT</span>
          <span className="text-purple-300 font-semibold">1080×1920</span>
        </div>
      </div>

      {/* Frame 1: 16:9 Master Cinematic Frame */}
      <div
        ref={frame1Ref}
        className={`absolute w-[78%] h-[62%] rounded-2xl bg-[#0e0e1a] border border-white/[0.09] shadow-2xl ${
          isMobile ? '' : 'backdrop-blur-xl [transform-style:preserve-3d]'
        } p-4 sm:p-5 flex flex-col justify-between overflow-hidden`}
      >
        {/* Background Live Master Video Feed */}
        <div className="absolute inset-0 overflow-hidden opacity-45 mix-blend-screen pointer-events-none">
          <video
            ref={videoMasterRef}
            src="/videos/bunker-16x9.mp4"
            loop
            muted
            playsInline
            preload={isMobile ? 'none' : 'metadata'}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1a] via-[#0e0e1a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-950/30 via-transparent to-indigo-950/25" />
        </div>

        {/* Frame Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(139,92,246,1)] animate-ping" />
            <span className="text-[11px] font-mono font-semibold tracking-wider text-slate-100 uppercase">
              16:9 MASTER
            </span>
          </div>
          <span className="text-[10px] font-mono text-purple-200 font-medium px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/30">
            PRORES 422 HQ
          </span>
        </div>

        {/* Center Grid / Focal Reticle Target */}
        <div className="relative z-10 my-auto py-2">
          <div className="w-full h-16 sm:h-20 rounded-lg border border-dashed border-white/[0.12] relative flex items-center justify-center overflow-hidden bg-black/40">
            <div className="absolute inset-x-0 top-1/3 border-b border-white/[0.08]" />
            <div className="absolute inset-x-0 bottom-1/3 border-b border-white/[0.08]" />
            <div className="absolute inset-y-0 left-1/3 border-r border-white/[0.08]" />
            <div className="absolute inset-y-0 right-1/3 border-r border-white/[0.08]" />

            <div className="w-6 h-6 rounded-full border border-purple-400/60 flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.4)]">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            </div>

            {/* Sweep light shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/15 to-transparent -translate-x-full animate-[shimmer_3s_infinite]" />
          </div>
        </div>

        {/* Bottom Timeline & Running Dynamic Timecode Track */}
        <div className="relative z-10 flex flex-col gap-1.5">
          <div className="h-2 w-full bg-black/60 rounded-full relative overflow-hidden border border-white/[0.08]">
            {/* Animated Audio Equalizer Bars */}
            <div className="absolute inset-0 flex gap-0.5 items-center px-1">
              {Array.from({ length: 28 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 bg-purple-400/40 rounded-full transition-all duration-300"
                  style={{
                    height: `${30 + ((i * 7 + 11) % 70)}%`,
                  }}
                />
              ))}
            </div>
            {/* Smooth Playhead Scrubber */}
            <div
              ref={playheadRef}
              className="absolute top-0 bottom-0 left-0 w-1 bg-purple-300 shadow-[0_0_12px_rgba(192,132,252,1)]"
            />
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
            <span>00:00:00:00</span>
            <span ref={timecodeRef} className="text-purple-300 font-bold tracking-wider">
              00:01:24:18
            </span>
            <span>00:02:40:00</span>
          </div>
        </div>
      </div>
    </div>
  );
};
