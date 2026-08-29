import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CarouselControllerProps } from '../../types';

export const CarouselControls: React.FC<CarouselControllerProps> = ({
  activeIndex,
  totalItems,
  onPrev,
  onNext,
  onSelect,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-center gap-6 mt-8 sm:mt-10 ${className}`}>
      {/* Prev Button */}
      <button
        onClick={onPrev}
        aria-label="Previous slide"
        className="w-11 h-11 rounded-full flex items-center justify-center bg-white/[0.04] border border-white/10 hover:border-purple-500/50 hover:bg-purple-950/30 text-slate-300 hover:text-white transition-all duration-300 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-purple-500"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      {onSelect && (
        <div className="flex items-center gap-2" role="tablist" aria-label="Carousel navigation">
          {Array.from({ length: totalItems }).map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => onSelect(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer h-1.5 ${
                  isActive
                    ? 'w-8 bg-purple-500 shadow-[0_0_10px_rgba(139,92,246,0.6)]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            );
          })}
        </div>
      )}

      {/* Next Button */}
      <button
        onClick={onNext}
        aria-label="Next slide"
        className="w-11 h-11 rounded-full flex items-center justify-center bg-white/[0.04] border border-white/10 hover:border-purple-500/50 hover:bg-purple-950/30 text-slate-300 hover:text-white transition-all duration-300 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-purple-500"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};
