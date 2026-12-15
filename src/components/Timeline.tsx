import type { TimelineEntry } from '../content/founder';
import { Reveal } from './Reveal';
import styles from './Timeline.module.css';

export function Timeline({ entries }: { entries: readonly TimelineEntry[] }) {
  return (
    <ol className={styles.timeline}>
      {entries.map((entry, index) => (
        <Reveal as="li" key={entry.id} className={styles.item} delay={Math.min(index, 4) * 70}>
          <p className={styles.date}>{entry.dateLabel}</p>
          <div className={styles.content}>
            <h3 className={styles.title}>{entry.title}</h3>
            <p className={styles.body}>{entry.body}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
