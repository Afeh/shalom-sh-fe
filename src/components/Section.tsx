import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import styles from './Section.module.css';

type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: 'white' | 'mist' | 'navy';
  spacing?: 'default' | 'tight' | 'none';
  labelledBy?: string;
  ariaLabel?: string;
  className?: string;
};

export function Section({
  children,
  id,
  tone = 'white',
  spacing = 'default',
  labelledBy,
  ariaLabel,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      className={cx(
        'anchor',
        styles.section,
        styles[tone],
        spacing === 'tight' && styles.tight,
        spacing === 'none' && styles.none,
        tone === 'navy' && 'on-navy',
        className,
      )}
    >
      {children}
    </section>
  );
}
