import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { site } from '../content/site';
import { PhoneLink } from './PhoneLink';
import styles from './MobileMenu.module.css';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const location = useLocation();
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const sheet = sheetRef.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusable = () =>
      Array.from(sheet?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);

    focusable()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={sheetRef}
      id="mobile-menu"
      className={styles.sheet}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className={styles.top}>
        <span className={styles.topLabel}>Menu</span>
        <button type="button" className={styles.close} onClick={onClose}>
          <X size={24} strokeWidth={1.75} aria-hidden="true" />
          <span className="sr-only">Close menu</span>
        </button>
      </div>

      <nav aria-label="Main">
        <ul className={styles.list}>
          {site.nav.map((item) => {
            const current = item.to === '/#contact' ? location.pathname === '/' : location.pathname === item.to;
            return (
              <li key={item.id}>
                <Link
                  to={item.to}
                  className={styles.link}
                  aria-current={current ? 'page' : undefined}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.bottom}>
        <p className={styles.bottomLabel}>Call us</p>
        {site.phones.map((phone) => (
          <PhoneLink
            key={phone.id}
            phone={phone}
            location="mobile-menu"
            className={styles.phone}
          />
        ))}
        <a className={styles.email} href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
    </div>
  );
}
