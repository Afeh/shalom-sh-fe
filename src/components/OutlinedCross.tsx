import { cx } from '../lib/cx';

type OutlinedCrossProps = {
  size?: number;
  className?: string;
  tone?: 'navy' | 'white';
};

/** Decorative brand device from the brochure cover. Used at most twice. */
export function OutlinedCross({ size = 96, className, tone = 'navy' }: OutlinedCrossProps) {
  return (
    <svg
      className={cx(className)}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={tone === 'white' ? 'var(--white)' : 'var(--navy)'}
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M38 4h24v34h34v24H62v34H38V62H4V38h34z" />
    </svg>
  );
}
