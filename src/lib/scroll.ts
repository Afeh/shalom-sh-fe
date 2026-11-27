/**
 * Scrolls to a section, moves focus to its heading (so keyboard and screen
 * reader users land in the right place) and keeps the URL hash in step.
 */
export function scrollToSection(id: string): void {
  const section = document.getElementById(id);
  if (!section) return;

  const headingId = section.getAttribute('aria-labelledby');
  const heading = headingId ? document.getElementById(headingId) : null;
  heading?.focus({ preventScroll: true });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

  window.history.replaceState(null, '', `#${id}`);
}

export function mapsDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
