import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { site } from '../content/site';
import { scrollToSection } from '../lib/scroll';
import { PhoneLink } from './PhoneLink';
import styles from './MobileMenu.module.css';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  activeId: string;
};

export function MobileMenu({ open, onClose, activeId }: MobileMenuProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const pendingTarget = useRef<string | null>(null);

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
      if (pendingTarget.current === null) previous?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open || pendingTarget.current === null) return;
    const target = pendingTarget.current;
    pendingTarget.current = null;
    scrollToSection(target);
  }, [open]);

  if (!open) return null;

  const goTo = (id: string) => {
    pendingTarget.current = id;
    onClose();
  };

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
          {site.nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={styles.link}
                aria-current={activeId === item.id ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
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
