import React from 'react';
import { StatItem } from '../../types';

interface StatCardProps {
  stat: StatItem;
  className?: string;
}

/**
 * StatCard foundation shell for Phase 3 (About Section Stats)
 */
export const StatCard: React.FC<StatCardProps> = ({ stat, className = '' }) => {
  return (
    <div
      className={`rounded-2xl p-6 bg-[#0d0d14] border border-white/[0.06] hover:border-purple-500/30 transition-all duration-300 text-center ${className}`}
    >
      <div className="text-3xl sm:text-4xl font-extrabold text-slate-50 font-heading mb-1 bg-gradient-to-r from-slate-100 via-white to-purple-200 bg-clip-text text-transparent">
        {stat.value}
        {stat.suffix}
      </div>
      <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-purple-400 mb-1">
        {stat.label}
      </div>
      {stat.description && (
        <div className="text-xs text-slate-400">{stat.description}</div>
      )}
    </div>
  );
};
