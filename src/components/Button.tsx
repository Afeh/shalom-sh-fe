import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cx } from '../lib/cx';
import styles from './Button.module.css';

type Variant = 'emergency' | 'primary' | 'outline' | 'outlineOnDark';

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  /** Client-side route target; takes precedence over href when both are given. */
  to?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
  fullWidth?: boolean;
  ariaLabel?: string;
  external?: boolean;
};

const variantClass: Record<Variant, string | undefined> = {
  emergency: styles.emergency,
  primary: styles.primary,
  outline: styles.outline,
  outlineOnDark: styles.outlineOnDark,
};

export function Button({
  children,
  variant = 'primary',
  href,
  to,
  onClick,
  type = 'button',
  disabled = false,
  icon,
  className,
  fullWidth = false,
  ariaLabel,
  external = false,
}: ButtonProps) {
  const classes = cx(styles.button, variantClass[variant], fullWidth && styles.fullWidth, className);

  const content = (
    <>
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
