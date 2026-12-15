import type { CSSProperties, MouseEvent } from 'react';
import { cx } from '../lib/cx';
import { scrollToSection } from '../lib/scroll';
import styles from './SpineNav.module.css';

type SpineSection = { id: string; label: string };

type SpineNavProps = {
  activeId: string;
  sections: readonly SpineSection[];
  variant?: 'rail' | 'bar';
};

const WIDTHS = [22, 24, 28, 32, 36, 40];

type State = 'upcoming' | 'current' | 'passed';

function stateFor(index: number, activeIndex: number): State {
  if (index === activeIndex) return 'current';
  return index < activeIndex ? 'passed' : 'upcoming';
}

function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  scrollToSection(id);
}

/**
 * One column of six vertebrae, one per page section: a navigator and a scroll
 * progress indicator. Above 1200px it is a fixed rail; below that it becomes a
 * segmented bar under the sticky header. Each page passes its own six sections.
 */
export function SpineNav({ activeId, sections, variant = 'rail' }: SpineNavProps) {
  const activeIndex = sections.findIndex((section) => section.id === activeId);

  if (variant === 'bar') {
    return (
      <nav aria-label="Page sections" className={styles.bar}>
        <ol className={styles.barList}>
          {sections.map((section, index) => {
            const state = stateFor(index, activeIndex);
            const isCurrent = state === 'current';

            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={cx(
                    styles.barLink,
                    state === 'current' && styles.barCurrent,
                    state === 'passed' && styles.barPassed,
                  )}
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={(event) => handleClick(event, section.id)}
                >
                  <span className={styles.barSegment} aria-hidden="true" />
                  <span className="sr-only">{section.label}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }

  return (
    <nav aria-label="Page sections" className={styles.rail}>
      <ol className={styles.list}>
        {sections.map((section, index) => {
          const state = stateFor(index, activeIndex);
          const width = WIDTHS[index] ?? 40;
          const isCurrent = state === 'current';

          return (
            <li key={section.id} className={styles.item}>
              <a
                href={`#${section.id}`}
                className={cx(styles.link, styles[state])}
                style={{ '--i': index } as CSSProperties}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={(event) => handleClick(event, section.id)}
              >
                <span className={styles.vertebra} aria-hidden="true">
                  <svg width={width} height={28} viewBox={`0 0 ${width} 28`} focusable="false">
                    <rect x="0.75" y="0.75" width={width - 1.5} height={26.5} rx="13.25" />
                  </svg>
                </span>
                <span className={styles.label}>{section.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
