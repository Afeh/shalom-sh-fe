import { Plus } from 'lucide-react';
import type { FaqItem } from '../content/faq';
import styles from './FaqList.module.css';

export function FaqList({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <details key={item.question} className={styles.item}>
          <summary className={styles.summary}>
            <span>{item.question}</span>
            <Plus className={styles.icon} size={20} strokeWidth={2} aria-hidden="true" />
          </summary>
          <p className={styles.answer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
