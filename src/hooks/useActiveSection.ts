import { useEffect, useState } from 'react';

/**
 * Tracks which of the given sections is in the middle band of the viewport.
 * The band is a thin strip (40% from the top, 50% from the bottom), so the
 * current section changes as the reader crosses it. When the section list
 * changes (on route change) the first section becomes active.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '');

  useEffect(() => {
    setActiveId((current) => (ids.includes(current) ? current : (ids[0] ?? '')));

    if (typeof IntersectionObserver === 'undefined') return;

    const visible = new Set<string>();
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }

        const next = ids.find((id) => visible.has(id));
        if (next) setActiveId(next);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
