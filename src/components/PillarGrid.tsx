import type { Pillar } from '../content/about';
import { Reveal } from './Reveal';
import styles from './PillarGrid.module.css';

export function PillarGrid({ items }: { items: readonly Pillar[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((item, index) => (
        <Reveal as="li" key={item.title} delay={(index % 3) * 90}>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.body}>{item.body}</p>
        </Reveal>
      ))}
    </ul>
  );
}
