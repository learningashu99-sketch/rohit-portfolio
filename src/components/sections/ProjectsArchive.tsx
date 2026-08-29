import React, { useState, useMemo, useRef, useEffect } from 'react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { ProjectCard } from '../cards/ProjectCard';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  { id: 'all', label: 'ALL PROJECTS' },
  { id: 'documentary', label: 'DOCUMENTARY' },
  { id: 'finance', label: 'FINANCE' },
  { id: 'commercial', label: 'COMMERCIAL' },
  { id: 'motion', label: 'MOTION DESIGN' },
  { id: 'shorts', label: 'SPORTS & SHORTS' },
];

export const ProjectsArchive: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS_DATA;
    return PROJECTS_DATA.filter(
      (project) => project.filterCategory === activeCategory
    );
  }, [activeCategory]);

  // Entrance reveal animation
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.projects-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.project-item', {
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 35,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="projects-header text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-purple-950/60 border border-purple-500/30 text-purple-300 mb-4 shadow-sm shadow-purple-950/40">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span>PORTFOLIO ARCHIVE</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-heading tracking-tight mb-4">
          PROJECTS
        </h2>

        <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed">
          A broader look at the edits, stories, and visual experiments behind the work.
        </p>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mt-8 sm:mt-10">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-950/60 border border-purple-400/40'
                    : 'bg-white/[0.03] hover:bg-white/[0.07] text-slate-400 hover:text-slate-200 border border-white/[0.08]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial 2-Column Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 transition-all duration-300"
      >
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-item">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};
