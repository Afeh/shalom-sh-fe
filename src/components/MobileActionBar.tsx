import { useEffect, useState } from 'react';
import { primaryPhone, site } from '../content/site';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import { mapsDirectionsUrl, whatsappUrl } from '../lib/scroll';
import { Button } from './Button';
import styles from './MobileActionBar.module.css';

export function MobileActionBar() {
  const [formVisible, setFormVisible] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const form = document.getElementById('appointment');
    if (!form || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setFormVisible(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );

    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const isField = (target: EventTarget | null) =>
      target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);

    const onFocusIn = (event: FocusEvent) => setKeyboardOpen(isField(event.target));
    const onFocusOut = () => setKeyboardOpen(false);

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);

    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <nav
      aria-label="Quick actions"
      className={cx(styles.bar, (formVisible || keyboardOpen) && styles.hidden)}
    >
      <Button
        variant="emergency"
        href={primaryPhone.tel}
        fullWidth
        className={styles.action}
        onClick={() => track('call_click', { number: 'primary', location: 'mobile-bar' })}
      >
        {site.mobileBar.call}
      </Button>
      <Button
        variant="outline"
        href={whatsappUrl(site.whatsapp.number, site.whatsapp.prefill)}
        external
        fullWidth
        className={styles.action}
        onClick={() => track('whatsapp_click', { location: 'mobile-bar' })}
      >
        {site.mobileBar.whatsapp}
      </Button>
      <Button
        variant="outline"
        href={mapsDirectionsUrl(site.address.mapsQuery)}
        external
        fullWidth
        className={styles.action}
        onClick={() => track('directions_click', { location: 'mobile-bar' })}
      >
        {site.mobileBar.directions}
      </Button>
    </nav>
  );
}
