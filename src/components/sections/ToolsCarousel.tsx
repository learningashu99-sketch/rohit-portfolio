import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TOOLS_DATA } from '../../data/portfolioData';
import { ToolCard } from '../cards/ToolCard';
import { ShutterRLogo } from '../ui/ShutterRLogo';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ToolsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalItems = TOOLS_DATA.length;
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1));
  }, [totalItems]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
  }, [totalItems]);

  // Keyboard navigation when section is in viewport
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;

      if (inView) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  // Touch / Swipe Navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  // GSAP Scroll Entrance Reveal with fail-safe clearProps
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tools-header',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.tools-carousel-container',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const prevIndex = (activeIndex - 1 + totalItems) % totalItems;
  const nextIndex = (activeIndex + 1) % totalItems;

  const prevTool = TOOLS_DATA[prevIndex];
  const activeTool = TOOLS_DATA[activeIndex];
  const nextTool = TOOLS_DATA[nextIndex];

  return (
    <section
      id="tools"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden scroll-mt-24"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header with Shutter R Logo */}
      <div className="tools-header text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-purple-950/70 border border-purple-500/35 text-purple-300 mb-4 shadow-sm shadow-purple-950/40">
          <ShutterRLogo className="w-4 h-4 text-purple-400" size={16} />
          <span>TOOLKIT & WORKFLOW</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-heading tracking-tight mb-4">
          TOOLS I USE
        </h2>

        <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed">
          Industry-standard NLEs, motion engines, and post-production software dialed for speed and precision.
        </p>
      </div>

      {/* 3-Card Center-Dominant Carousel */}
      <div
        className="tools-carousel-container relative flex flex-col items-center justify-center min-h-[420px] sm:min-h-[440px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative w-full max-w-4xl flex items-center justify-center min-h-[380px]">
          {/* Left Preview */}
          <ToolCard
            key={prevTool.id}
            tool={prevTool}
            position="left"
            onClick={handlePrev}
          />

          {/* Active Center */}
          <ToolCard
            key={activeTool.id}
            tool={activeTool}
            position="center"
          />

          {/* Right Preview */}
          <ToolCard
            key={nextTool.id}
            tool={nextTool}
            position="right"
            onClick={handleNext}
          />
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-6 mt-12 z-30">
          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous tool"
            className="p-3 rounded-full bg-[#141424] border border-white/10 hover:border-purple-500/50 text-slate-300 hover:text-white transition-all shadow-lg hover:shadow-purple-950/50 cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Indicator Dots */}
          <div className="flex items-center gap-2">
            {TOOLS_DATA.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to tool slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 h-2 bg-purple-500 shadow-sm shadow-purple-500/80'
                    : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next tool"
            className="p-3 rounded-full bg-[#141424] border border-white/10 hover:border-purple-500/50 text-slate-300 hover:text-white transition-all shadow-lg hover:shadow-purple-950/50 cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
