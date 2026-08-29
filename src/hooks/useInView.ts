import { useState, useEffect, RefObject } from 'react';

interface UseInViewOptions {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useInView = (
  targetRef: RefObject<HTMLElement | null>,
  options: UseInViewOptions = {}
): boolean => {
  const { threshold = 0.1, rootMargin = '50px 0px', triggerOnce = false } = options;
  const [isInView, setIsInView] = useState<boolean>(false);

  useEffect(() => {
    const el = targetRef.current;
    if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // Fallback to true if IntersectionObserver is not supported
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.unobserve(el);
          }
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [targetRef, threshold, rootMargin, triggerOnce]);

  return isInView;
};
