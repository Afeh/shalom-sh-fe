import type { NavItem } from './site';

export type SpineSection = { id: string; label: string };

/** The spine always has six vertebrae, one per page section. */
export const pageSpines = {
  home: [
    { id: 'top', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'neurosurgery', label: 'Brain and spine' },
    { id: 'founder', label: 'Our founder' },
    { id: 'values', label: 'Outreach and values' },
    { id: 'contact', label: 'Contact' },
  ] satisfies SpineSection[],
  about: [
    { id: 'story', label: 'Story' },
    { id: 'vision-mission', label: 'Vision and mission' },
    { id: 'philosophy', label: 'Philosophy' },
    { id: 'pillars', label: 'Pillars' },
    { id: 'sehco', label: 'SEHCO' },
    { id: 'commitment', label: 'Commitment' },
  ] satisfies SpineSection[],
  founder: [
    { id: 'intro', label: 'Introduction' },
    { id: 'why-shalom', label: 'Why Shalom' },
    { id: 'career', label: 'Career' },
    { id: 'training', label: 'Training' },
    { id: 'innovation', label: 'Innovation' },
    { id: 'qualifications', label: 'Qualifications' },
  ] satisfies SpineSection[],
  services: [
    { id: 'brain-spine-nerves', label: 'Brain, spine and nerves' },
    { id: 'surgery', label: 'Surgery' },
    { id: 'women-children', label: 'Women and children' },
    { id: 'medicine-diagnostics', label: 'Medicine and diagnostics' },
    { id: 'emergency', label: 'Emergency' },
    { id: 'how-to-be-seen', label: 'How to be seen' },
  ] satisfies SpineSection[],
} as const;

export type PageKey = keyof typeof pageSpines;

export type PageMeta = {
  key: PageKey | 'not-found';
  path: string;
  title: string;
  description: string;
};

export const PAGES: Record<PageKey, PageMeta> = {
  home: {
    key: 'home',
    path: '/',
    title: 'Shalom Specialist Hospital and Neurosurgical Center | Ibadan',
    description:
      "Specialist hospital in Ibadan for brain and spine surgery, general and paediatric surgery, orthopaedics, women's health and 24-hour emergency care.",
  },
  about: {
    key: 'about',
    path: '/about',
    title: 'About the hospital | Shalom Specialist Hospital, Ibadan',
    description:
      'Our story, vision, mission and philosophy of care. A specialist hospital in Ibadan and part of Shalom Evangelical Healthcare Outreach.',
  },
  founder: {
    key: 'founder',
    path: '/founder',
    title: 'Prof. Timothy Olugbenga Odebode | Founder and Medical Director',
    description:
      'Professor of Neurosurgery and Consultant Neurosurgeon. His career, training, inventions and why he founded Shalom Specialist Hospital in Ibadan.',
  },
  services: {
    key: 'services',
    path: '/services',
    title: 'Services | Shalom Specialist Hospital, Ibadan',
    description:
      'Neurosurgery, neurology, surgery, orthopaedics, obstetrics and gynaecology, paediatrics, laboratory services and 24-hour emergency care.',
  },
};

export const NOT_FOUND_META: PageMeta = {
  key: 'not-found',
  path: '/404',
  title: 'Page not found | Shalom Specialist Hospital, Ibadan',
  description: 'The page you are looking for could not be found.',
};

const EMPTY_SPINE: readonly SpineSection[] = [];

export function pageForPath(pathname: string): {
  key: PageKey | 'not-found';
  meta: PageMeta;
  spine: readonly SpineSection[];
} {
  const normalised = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (normalised === '/' || normalised === '') {
    return { key: 'home', meta: PAGES.home, spine: pageSpines.home };
  }
  if (normalised === '/about') return { key: 'about', meta: PAGES.about, spine: pageSpines.about };
  if (normalised === '/founder') {
    return { key: 'founder', meta: PAGES.founder, spine: pageSpines.founder };
  }
  if (normalised === '/services') {
    return { key: 'services', meta: PAGES.services, spine: pageSpines.services };
  }

  return { key: 'not-found', meta: NOT_FOUND_META, spine: EMPTY_SPINE };
}

export const footerNav: NavItem[] = [
  { id: 'about', label: 'About', to: '/about' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'founder', label: 'Our founder', to: '/founder' },
];
