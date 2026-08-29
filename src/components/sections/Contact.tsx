import React, { useRef, useEffect } from 'react';
import { Container } from '../layout/Container';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Heading Reveal
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // 2. CTA Button Reveal
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // 3. Contact Links Reveal
      if (linksRef.current) {
        gsap.fromTo(
          linksRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.25,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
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
      id="contact"
      ref={sectionRef}
      className="relative py-28 sm:py-36 lg:py-44 border-t border-white/[0.05] overflow-hidden scroll-mt-24"
      aria-label="Contact Rohit Rai"
    >
      {/* Ambient Lighting Accents */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-indigo-900/10 blur-[130px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <Container size="lg">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Section Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-purple-950/70 border border-purple-500/35 text-purple-300 mb-6 shadow-sm shadow-purple-950/40">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span>START A PROJECT</span>
          </div>

          {/* Heading and Supporting Line */}
          <div ref={contentRef} className="space-y-4 mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-50 font-heading tracking-tight leading-tight">
              HAVE A PROJECT IN MIND?
            </h2>
            <p className="text-base sm:text-xl font-medium text-purple-300/90 font-sans tracking-wide">
              LET'S CREATE SOMETHING WORTH WATCHING.
            </p>
          </div>

          {/* Primary CTA Button */}
          <div ref={ctaRef} className="mb-14 sm:mb-18 w-full max-w-sm">
            <a
              href="mailto:rohitrai9968@gmail.com"
              className="group relative flex items-center justify-center gap-3 w-full py-4 sm:py-5 px-8 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white font-bold text-base sm:text-lg tracking-wider transition-all duration-500 shadow-xl shadow-purple-950/70 hover:shadow-purple-700/40 hover:scale-[1.02] active:scale-[0.98] border border-purple-400/30"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Real Contact Channel Links */}
          <div
            ref={linksRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full max-w-3xl pt-8 border-t border-white/[0.06]"
          >
            {/* Email */}
            <a
              href="mailto:rohitrai9968@gmail.com"
              className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-[#0c0c16] border border-white/[0.08] hover:border-purple-500/40 text-left transition-all duration-300 group hover:bg-[#121222] shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-105 group-hover:text-purple-300 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <span className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                  Email
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white truncate">
                  rohitrai9968@gmail.com
                </span>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/rohit._1028/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-[#0c0c16] border border-white/[0.08] hover:border-purple-500/40 text-left transition-all duration-300 group hover:bg-[#121222] shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-105 group-hover:text-purple-300 transition-transform">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <span className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                  Instagram
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white truncate">
                  @rohit._1028
                </span>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+917838718477"
              className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-[#0c0c16] border border-white/[0.08] hover:border-purple-500/40 text-left transition-all duration-300 group hover:bg-[#121222] shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-950/70 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-105 group-hover:text-purple-300 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div className="overflow-hidden">
                <span className="block text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                  Phone
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white truncate">
                  +91 78387 18477
                </span>
              </div>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
