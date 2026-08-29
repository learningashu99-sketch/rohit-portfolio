import React, { useRef } from 'react';
import { useGsapContext } from '../../hooks/useGsapContext';
import { gsap } from '../../utils/gsapConfig';

interface StatItemNumeric {
  id: string;
  targetValue: number;
  suffix: string;
  label: string;
  description: string;
}

const STATS_ITEMS: StatItemNumeric[] = [
  {
    id: 'stat-videos',
    targetValue: 700,
    suffix: '+',
    label: 'VIDEOS EDITED',
    description: 'High-impact short & long-form cuts across channels',
  },
  {
    id: 'stat-clients',
    targetValue: 20,
    suffix: '+',
    label: 'CLIENTS & BRANDS',
    description: 'Trusted creator and brand partnerships',
  },
  {
    id: 'stat-experience',
    targetValue: 3,
    suffix: '+',
    label: 'YEARS VIDEO EDITING',
    description: 'Dedicated post-production & storytelling craft',
  },
  {
    id: 'stat-views',
    targetValue: 15,
    suffix: 'M+',
    label: 'VIEWS ON EDITED CONTENT',
    description: 'Organic audience reach across YouTube & social',
  },
];

export const StatsGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGsapContext(
    (_ctx, isReducedMotion) => {
      if (isReducedMotion) {
        // Reduced motion: Set final values immediately
        STATS_ITEMS.forEach((item, index) => {
          if (countRefs.current[index]) {
            countRefs.current[index]!.innerText = `${item.targetValue}`;
          }
        });
        return;
      }

      // Count-up animation triggered on scroll
      STATS_ITEMS.forEach((item, index) => {
        const el = countRefs.current[index];
        if (!el) return;

        const counter = { val: 0 };

        gsap.to(counter, {
          val: item.targetValue,
          duration: 2.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            el.innerText = `${Math.round(counter.val)}`;
          },
        });
      });
    },
    containerRef,
    []
  );

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-20"
      aria-label="Verified Statistics"
    >
      {STATS_ITEMS.map((stat, idx) => (
        <div
          key={stat.id}
          className="rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-[#0c0c16]/95 border border-white/[0.08] hover:border-purple-500/40 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.16)] group text-center flex flex-col justify-between"
        >
          <div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 font-heading mb-1.5 tracking-tight flex items-center justify-center">
              <span
                ref={(el) => {
                  countRefs.current[idx] = el;
                }}
                className="bg-gradient-to-r from-white via-slate-100 to-purple-300 bg-clip-text text-transparent"
              >
                {stat.targetValue}
              </span>
              <span className="text-purple-400 font-extrabold text-2xl sm:text-3xl lg:text-4xl ml-0.5">
                {stat.suffix}
              </span>
            </div>
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-purple-300/90 mb-2">
              {stat.label}
            </div>
          </div>
          <div className="text-[11px] sm:text-xs text-slate-400 font-normal leading-relaxed border-t border-white/[0.06] pt-2.5 mt-1">
            {stat.description}
          </div>
        </div>
      ))}
    </div>
  );
};
