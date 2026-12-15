import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone } from 'lucide-react';
import { primaryPhone, site } from '../content/site';
import type { SpineSection } from '../content/pages';
import { useDisclosure } from '../hooks/useDisclosure';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import { Brand } from './Brand';
import { Button } from './Button';
import { MobileMenu } from './MobileMenu';
import { SpineNav } from './SpineNav';
import styles from './SiteHeader.module.css';

type SiteHeaderProps = {
  activeId: string;
  sections: readonly SpineSection[];
};

export function SiteHeader({ activeId, sections }: SiteHeaderProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const menu = useDisclosure();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCurrent = (to: string) => {
    if (to === '/#contact') return location.pathname === '/' && activeId === 'contact';
    return location.pathname === to;
  };

  return (
    <>
      <header className={cx(styles.header, scrolled && styles.scrolled)}>
        <div className={cx('container', styles.inner)}>
          <Link
            className={styles.brandLink}
            to="/"
            aria-label={`${site.name}, home`}
            onClick={(event) => {
              if (location.pathname !== '/') return;
              event.preventDefault();
              const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
            }}
          >
            <Brand />
          </Link>

          <nav aria-label="Main" className={styles.nav}>
            <ul className={styles.navList}>
              {site.nav.map((item) => (
                <li key={item.id}>
                  <Link
                    className={styles.navLink}
                    to={item.to}
                    aria-current={isCurrent(item.to) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Button
              variant="emergency"
              href={primaryPhone.tel}
              icon={<Phone size={20} strokeWidth={1.75} />}
              className={styles.cta}
              onClick={() => track('call_click', { number: 'primary', location: 'header' })}
            >
              Call emergency
            </Button>
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={menu.open}
              aria-controls="mobile-menu"
              onClick={menu.toggle}
            >
              <Menu size={24} strokeWidth={1.75} aria-hidden="true" />
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>

        {sections.length > 0 ? <SpineNav activeId={activeId} sections={sections} variant="bar" /> : null}
      </header>

      <MobileMenu open={menu.open} onClose={menu.closeDisclosure} />
    </>
  );
}
