import { useEffect, useState } from 'react';
import { Menu, Phone } from 'lucide-react';
import { primaryPhone, site } from '../content/site';
import { useDisclosure } from '../hooks/useDisclosure';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import { scrollToSection } from '../lib/scroll';
import { Brand } from './Brand';
import { Button } from './Button';
import { MobileMenu } from './MobileMenu';
import { SpineNav } from './SpineNav';
import styles from './SiteHeader.module.css';

type SiteHeaderProps = {
  activeId: string;
};

export function SiteHeader({ activeId }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const menu = useDisclosure();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={cx(styles.header, scrolled && styles.scrolled)}>
        <div className={cx('container', styles.inner)}>
          <a
            className={styles.brandLink}
            href="#top"
            aria-label={`${site.name}, back to top`}
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('top');
            }}
          >
            <Brand />
          </a>

          <nav aria-label="Main" className={styles.nav}>
            <ul className={styles.navList}>
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    className={styles.navLink}
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    {item.label}
                  </a>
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

        <SpineNav activeId={activeId} variant="bar" />
      </header>

      <MobileMenu open={menu.open} onClose={menu.closeDisclosure} activeId={activeId} />
    </>
  );
}
