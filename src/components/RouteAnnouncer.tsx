import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { resolveMeta } from '../lib/meta';

/**
 * On route change: scroll to the top (or to the hash target), move focus to
 * the page heading and announce the new page title to screen readers.
 */
export function RouteAnnouncer() {
  const location = useLocation();
  const [message, setMessage] = useState('');
  const firstRender = useRef(true);

  useEffect(() => {
    const meta = resolveMeta(location.pathname);
    const hash = location.hash.replace(/^#/, '');

    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        const frame = requestAnimationFrame(() => {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

          const labelledBy = target.getAttribute('aria-labelledby');
          const heading = labelledBy
            ? document.getElementById(labelledBy)
            : target.querySelector<HTMLElement>('h1, h2');
          heading?.focus({ preventScroll: true });
          setMessage(meta.title);
        });
        return () => cancelAnimationFrame(frame);
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const isFirstRender = firstRender.current;
    firstRender.current = false;
    if (isFirstRender) return;

    const main = document.getElementById('main');
    main?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
    setMessage(meta.title);
  }, [location.pathname, location.hash]);

  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}
