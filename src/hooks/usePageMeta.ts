import { useEffect } from 'react';
import { resolveMeta } from '../lib/meta';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(attribute: 'name' | 'property', key: string): void {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.append(link);
  }
  link.setAttribute('href', href);
}

/**
 * Keeps document.title, description, canonical, Open Graph, Twitter and
 * JSON-LD tags in step with the current route on client-side navigation.
 */
export function usePageMeta(pathname: string): void {
  useEffect(() => {
    const meta = resolveMeta(pathname);

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertCanonical(meta.canonical);

    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', meta.canonical);
    upsertMeta('property', 'og:image', meta.image);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', meta.image);

    if (meta.robots) upsertMeta('name', 'robots', meta.robots);
    else removeMeta('name', 'robots');

    let script = document.getElementById('page-jsonld');
    if (meta.jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.id = 'page-jsonld';
        script.setAttribute('type', 'application/ld+json');
        document.head.append(script);
      }
      script.textContent = JSON.stringify(meta.jsonLd);
    } else {
      script?.remove();
    }
  }, [pathname]);
}
