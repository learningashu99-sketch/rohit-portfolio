import React, { useRef, useEffect } from 'react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { StatsGrid } from './StatsGrid';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Film, Volume2, Sparkles, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  // GSAP Entrance Animations with fail-safe clearProps
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Profile Card Reveal
      if (profileRef.current) {
        gsap.fromTo(
          profileRef.current,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: profileRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }

      // 2. Intro Text Reveal
      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.1,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: introRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-32 border-b border-white/[0.04] overflow-hidden scroll-mt-24"
      aria-label="About Rohit Rai"
    >
      {/* Background Subtle Ambient Lighting */}
      <div
        className="absolute top-1/4 right-1/4 w-[500px] h-[350px] bg-purple-900/10 blur-[140px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-1/4 w-[450px] h-[350px] bg-indigo-950/15 blur-[140px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <Container size="lg">
        {/* Section Heading */}
        <SectionHeading
          tag="ABOUT ME"
          title="THE EDITOR BEHIND THE CUT."
          subtitle="Transforming raw footage into rhythm-driven narratives engineered for retention, emotion, and visual impact."
          align="center"
        />

        {/* Main Two-Column Editorial Profile Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mt-12 sm:mt-16">
          {/* Left Column: Real Profile Photo Card with Subtle Avatar Accent */}
          <div ref={profileRef} className="lg:col-span-5 w-full">
            <div className="relative rounded-3xl p-5 sm:p-7 bg-[#0c0c16] border border-white/[0.08] shadow-2xl backdrop-blur-xl overflow-hidden group hover:border-purple-500/40 transition-all duration-500">
              {/* Subtle ambient lighting inside card */}
              <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-transparent to-black/80 pointer-events-none" />

              {/* Real Rohit Portrait */}
              <div className="relative z-10 w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/[0.06] shadow-inner bg-[#090912]">
                <img
                  src="/images/rohit-portrait.jpg"
                  alt="Rohit Rai - Video Editor & Storyteller"
                  className="w-full h-full object-cover object-top filter contrast-[1.03] group-hover:scale-[1.02] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c16] via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute inset-0 bg-purple-950/10 mix-blend-overlay pointer-events-none" />
              </div>

              {/* Profile Identity Details */}
              <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100 font-heading tracking-tight">
                    ROHIT RAI
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-purple-400 font-semibold mt-0.5">
                    VIDEO EDITOR / STORYTELLER
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 mt-2">
                    <MapPin className="w-3 h-3 text-purple-400" />
                    <span>NEW DELHI, INDIA</span>
                  </div>
                </div>

                {/* Character Avatar Identity Accent */}
                <div className="relative group/avatar">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-purple-500/40 shadow-lg shadow-purple-950/60 bg-[#121222] flex items-center justify-center p-0.5">
                    <img
                      src="/images/rohit-avatar.jpg"
                      alt="Rohit Rai Character Avatar"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-purple-500 border-2 border-[#0c0c16]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Main Introduction & Statistics */}
          <div ref={introRef} className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Headline */}
            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-100 font-heading tracking-tight mb-6 leading-[1.15]">
              I DON'T JUST EDIT.
              <br />
              I SHAPE HOW <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-300 to-indigo-300">STORIES FEEL.</span>
            </h3>

            {/* Concise Human Copy */}
            <div className="space-y-4 text-sm sm:text-base text-slate-300/90 font-normal leading-relaxed">
              <p>
                I'm Rohit Rai, a video editor and storyteller focused on creating content that connects, retains attention, and leaves an impact.
              </p>
              <p>
                From high-energy creator content and documentaries to brand-led storytelling, I work with creators, educators, and brands to turn raw footage into clear, engaging stories.
              </p>
              <p>
                My approach is simple — understand the story, find the right rhythm, and let the edit do the talking.
              </p>
            </div>

            {/* Integrated Verified Statistics */}
            <StatsGrid />
          </div>
        </div>

        {/* Section: WHAT DEFINES MY EDITS */}
        <div className="mt-20 sm:mt-24 pt-12 border-t border-white/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-purple-400 font-mono mb-2">
              PHILOSOPHY & CRAFT
            </h4>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-heading tracking-tight">
              WHAT DEFINES MY EDITS
            </h3>
          </div>

          {/* Guaranteed 3-column responsive grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {/* Card 1: Pacing Flow */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0c0c16] border border-white/[0.08] hover:border-purple-500/40 transition-all duration-300 shadow-lg group flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-4 group-hover:scale-110 transition-transform">
                  <Film className="w-5 h-5 text-purple-400" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-100 font-heading tracking-tight mb-2">
                  PACING FLOW
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Every cut is intentional. I build momentum and remove dead space so the story keeps moving.
                </p>
              </div>
            </div>

            {/* Card 2: Sonic Impact */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0c0c16] border border-white/[0.08] hover:border-purple-500/40 transition-all duration-300 shadow-lg group flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-4 group-hover:scale-110 transition-transform">
                  <Volume2 className="w-5 h-5 text-purple-400" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-100 font-heading tracking-tight mb-2">
                  SONIC IMPACT
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Sound is part of the storytelling. Music, dialogue, Foley and transitions work together to create impact.
                </p>
              </div>
            </div>

            {/* Card 3: Visual Hooks */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0c0c16] border border-white/[0.08] hover:border-purple-500/40 transition-all duration-300 shadow-lg group flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-100 font-heading tracking-tight mb-2">
                  VISUAL HOOKS
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Strong framing, movement and visual transitions help capture attention without distracting from the story.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Philosophy */}
        <div className="mt-14 sm:mt-18 text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-mono text-slate-400 italic">
            "Great editing is invisible. The audience shouldn't notice the cuts — they should feel the story."
          </p>
        </div>
      </Container>
    </section>
  );
};
