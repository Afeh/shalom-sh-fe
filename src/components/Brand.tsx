import { site } from '../content/site';
import { cx } from '../lib/cx';
import styles from './Brand.module.css';

type BrandProps = {
  variant?: 'header' | 'footer';
  tone?: 'navy' | 'white';
  className?: string;
};

/**
 * Temporary text-only wordmark. The client's roundel and wordmark files are
 * still outstanding, so this is deliberately type only and flagged in
 * CONFIRM.md. It is the one place all caps is allowed.
 */
export function Brand({ variant = 'header', tone = 'navy', className }: BrandProps) {
  return (
    <span className={cx(styles.brand, styles[variant], tone === 'white' && styles.light, className)}>
      <span className={styles.roundel} aria-hidden="true">
        <span className={styles.initials}>SSH</span>
      </span>
      <span className={styles.wordmark}>
        <span className={styles.full}>
          Shalom Specialist Hospital
          <span className={styles.line}>And Neurosurgical Center</span>
        </span>
        <span className={styles.compactName}>{site.shortName}</span>
      </span>
    </span>
  );
}
