import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Check if the user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Standard cinematic easing presets for the portfolio
 */
export const EASINGS = {
  smooth: 'power3.out',
  cinematic: 'power4.out',
  snap: 'expo.out',
  inOut: 'power3.inOut',
};

/**
 * Standard transition durations (seconds)
 */
export const DURATIONS = {
  fast: 0.3,
  standard: 0.6,
  cinematic: 0.9,
  slow: 1.2,
};

export { gsap, ScrollTrigger };
