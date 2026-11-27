import { Phone } from 'lucide-react';
import type { Phone as PhoneType } from '../content/site';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import styles from './PhoneLink.module.css';

type PhoneLinkProps = {
  phone: PhoneType;
  location: string;
  variant?: 'light' | 'onNavy';
  size?: 'default' | 'large';
  withIcon?: boolean;
  className?: string;
};

export function PhoneLink({
  phone,
  location,
  variant = 'light',
  size = 'default',
  withIcon = false,
  className,
}: PhoneLinkProps) {
  return (
    <a
      className={cx(
        styles.phone,
        variant === 'onNavy' ? styles.onNavy : styles.light,
        size === 'large' ? styles.large : styles.default,
        className,
      )}
      href={phone.tel}
      onClick={() => track('call_click', { number: phone.id, location })}
    >
      {withIcon ? (
        <span className={styles.icon} aria-hidden="true">
          <Phone size={20} strokeWidth={1.75} />
        </span>
      ) : null}
      {phone.display}
    </a>
  );
}
