import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { CarouselControls } from '../ui/CarouselControls';
import { VideoCard } from '../cards/VideoCard';
import { BEST_WORK_DATA } from '../../data/portfolioData';
import { useGsapContext } from '../../hooks/useGsapContext';
import { useInView } from '../../hooks/useInView';
import { gsap, EASINGS } from '../../utils/gsapConfig';

export const BestWorkCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const totalItems = BEST_WORK_DATA.length;

  const isInView = useInView(sectionRef, { threshold: 0.1, rootMargin: '100px 0px' });

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1));
  }, [totalItems]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
  }, [totalItems]);

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Keyboard navigation when section is focused or in viewport
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!sectionRef.current || !isInView) return;

      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, isInView]);

  // Touch Swipe Gesture Handling
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45; // Minimum px for swipe trigger

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  // GSAP ScrollTrigger Entrance Reveal
  useGsapContext(
    (_ctx, isReducedMotion) => {
      if (isReducedMotion || !sectionRef.current) return;

      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: EASINGS.cinematic,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
          clearProps: 'all',
        }
      );
    },
    sectionRef,
    []
  );

  const getPosition = (index: number): 'center' | 'left' | 'right' | 'hidden' => {
    if (index === activeIndex) return 'center';

    const prevIndex = activeIndex === 0 ? totalItems - 1 : activeIndex - 1;
    const nextIndex = activeIndex === totalItems - 1 ? 0 : activeIndex + 1;

    if (index === prevIndex) return 'left';
    if (index === nextIndex) return 'right';
    return 'hidden';
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative py-20 sm:py-28 lg:py-36 border-b border-white/[0.04] overflow-hidden select-none"
      aria-label="Best Work and Featured Edits"
    >
      {/* Subtle Background Radial Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] sm:w-[600px] h-[300px] sm:h-[400px] bg-purple-900/10 blur-[60px] sm:blur-[140px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <Container size="lg">
        {/* Section Header */}
        <SectionHeading
          tag="FEATURED EDITS"
          title="BEST WORK"
          subtitle="A selection of edits built to hold attention, shape rhythm, and make every cut count."
          align="center"
        />

        {/* 3-Card Cinematic Carousel Stage */}
        <div
          ref={carouselTrackRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-6xl mx-auto h-[440px] sm:h-[480px] lg:h-[520px] flex items-center justify-center overflow-visible"
        >
          {BEST_WORK_DATA.map((video, index) => {
            const pos = getPosition(index);
            return (
              <VideoCard
                key={video.id}
                video={video}
                position={pos}
                isInView={isInView}
                onClick={() => {
                  if (pos === 'left') handlePrev();
                  if (pos === 'right') handleNext();
                }}
              />
            );
          })}
        </div>

        {/* Carousel Prev/Next & Dot Controls */}
        <CarouselControls
          activeIndex={activeIndex}
          totalItems={totalItems}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelect={handleSelect}
        />
      </Container>
    </section>
  );
};
