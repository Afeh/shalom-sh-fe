import { useEffect, useRef } from 'react';

/**
 * Writes a small vertical offset, driven by the element's distance from the
 * viewport centre, into the `--parallax` custom property. CSS decides how much
 * of that offset each layer uses. Disabled for reduced-motion users.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(strength = 0.16) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches || document.documentElement.dataset.saveData === 'true') return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const distanceFromCentre = rect.top + rect.height / 2 - window.innerHeight / 2;
      const offset = Math.max(-80, Math.min(80, distanceFromCentre * -strength));
      element.style.setProperty('--parallax', `${offset.toFixed(2)}px`);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [strength]);

  return ref;
}
