import React, { useRef } from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { HeroVisual } from './HeroVisual';
import { useGsapContext } from '../../hooks/useGsapContext';
import { gsap, EASINGS } from '../../utils/gsapConfig';
import { ArrowRight, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLAnchorElement>(null);

  useGsapContext(
    (_ctx, isReducedMotion) => {
      if (isReducedMotion) {
        return;
      }

      // Entrance animation enhancing existing visible DOM
      const entranceTl = gsap.timeline({
        defaults: { ease: EASINGS.cinematic },
      });

      const targets = [
        eyebrowRef.current,
        nameRef.current,
        headlineRef.current,
        subtextRef.current,
        ctaRef.current,
      ].filter(Boolean);

      if (targets.length > 0) {
        entranceTl.from(targets, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          clearProps: 'all', // Ensures styles revert to clean CSS upon completion
        });
      }

      if (scrollIndicatorRef.current) {
        entranceTl.from(
          scrollIndicatorRef.current,
          {
            opacity: 0,
            y: 10,
            duration: 0.6,
            clearProps: 'all',
          },
          '-=0.3'
        );
      }
    },
    heroRef,
    []
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 overflow-hidden border-b border-white/[0.04]"
      aria-label="Introduction & Overview"
    >
      {/* Background Ambient Lighting (Dark & Controlled) */}
      <div
        className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[350px] bg-purple-900/10 blur-[140px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-10 w-[350px] h-[300px] bg-indigo-900/10 blur-[130px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <Container size="lg" className="my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center">
          {/* LEFT: Hero Content & Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* 1. Small Eyebrow */}
            <div
              ref={eyebrowRef}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-widest uppercase bg-purple-950/40 border border-purple-500/20 text-purple-300 mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span>VIDEO EDITOR / STORYTELLER</span>
            </div>

            {/* 2. ROHIT RAI Name (Visible & refined, not larger than headline) */}
            <div
              ref={nameRef}
              className="text-base sm:text-lg font-bold tracking-widest text-slate-300 uppercase mb-3 font-heading flex items-center gap-3"
            >
              <span>ROHIT RAI</span>
              <span className="h-px w-10 bg-purple-500/40" />
            </div>

            {/* 3. Main Headline */}
            <h1
              ref={headlineRef}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-50 uppercase leading-[1.08] mb-6"
            >
              I TURN RAW FOOTAGE
              <br />
              <span className="bg-gradient-to-r from-slate-100 via-purple-200 to-purple-400 bg-clip-text text-transparent">
                INTO STORIES THAT HIT.
              </span>
            </h1>

            {/* 4. Supporting Text */}
            <p
              ref={subtextRef}
              className="text-sm sm:text-base md:text-lg text-slate-400 font-normal leading-relaxed max-w-xl mb-8"
            >
              Crafting engaging videos for creators and brands through rhythm, emotion and detail.
            </p>

            {/* 5. Primary CTA */}
            <div ref={ctaRef} className="flex items-center gap-4">
              <Button
                href="#work"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
                className="group uppercase tracking-wider text-xs sm:text-sm font-bold shadow-[0_0_25px_rgba(139,92,246,0.3)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)]"
              >
                View My Work
              </Button>
            </div>
          </div>

          {/* RIGHT / VISUAL AREA: Custom Abstract Motion Composition */}
          <div className="lg:col-span-5 w-full flex items-center justify-center">
            <HeroVisual />
          </div>
        </div>
      </Container>

      {/* Subtle Scroll Indicator */}
      <div className="flex justify-center pt-8 sm:pt-10">
        <a
          ref={scrollIndicatorRef}
          href="#work"
          aria-label="Scroll to explore portfolio"
          className="group inline-flex flex-col items-center gap-1 text-[11px] font-mono tracking-widest text-slate-500 hover:text-purple-400 transition-colors"
        >
          <span className="uppercase text-[10px] tracking-widest">SCROLL</span>
          <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-1 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
