import { useLayoutEffect, useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapConfig';

// Use useIsomorphicLayoutEffect for SSR / browser safety
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Custom React hook that encapsulates GSAP animations inside a gsap.context()
 * for automatic scoping, safety, and cleanup upon unmount.
 *
 * Safe against Temporal Dead Zone (TDZ) and execution errors so React rendering is never blocked.
 *
 * @param callback Function containing GSAP animation logic
 * @param scopeRef RefObject to scope selector queries (optional)
 * @param dependencies Dependency array for effect re-execution
 */
export const useGsapContext = (
  callback: (ctx: gsap.Context, isReducedMotion: boolean) => void,
  scopeRef?: React.RefObject<HTMLElement | null>,
  dependencies: unknown[] = []
) => {
  const savedCallback = useRef(callback);
  savedCallback.current = callback;

  useIsomorphicLayoutEffect(() => {
    const isReduced = prefersReducedMotion();
    let ctx: gsap.Context | null = null;

    try {
      ctx = gsap.context((self) => {
        try {
          savedCallback.current(self, isReduced);
        } catch (err) {
          console.warn('[GSAP Animation Error in Context]:', err);
        }
      }, scopeRef?.current || undefined);
    } catch (err) {
      console.warn('[GSAP Context Initialization Error]:', err);
    }

    return () => {
      try {
        ctx?.revert();
      } catch (err) {
        console.warn('[GSAP Context Revert Error]:', err);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
};
