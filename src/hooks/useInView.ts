import { useEffect, useRef, useState } from 'react';

type UseInViewOptions = {
  /** Stop observing after the element has entered the viewport once. */
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
};

/**
 * Observes an element and reports whether it has entered the viewport.
 * Falls back to "visible" when IntersectionObserver is unavailable so content
 * is never left hidden.
 *
 * When `once` is false, the element resets only after it has left the viewport
 * completely, so small scroll movements do not flicker the reveal.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  once = true,
  threshold = 0.12,
  rootMargin = '0px 0px -8% 0px',
}: UseInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          setInView(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once && !entry.isIntersecting) {
          setInView(false);
        }
      },
      { threshold: [0, threshold], rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return { ref, inView };
}
