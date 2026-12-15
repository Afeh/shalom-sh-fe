import type { SpineSection } from '../content/pages';
import styles from './OnThisPage.module.css';

/** In-page anchor list for long pages; the fixed rail takes over at 1200px. */
export function OnThisPage({ sections }: { sections: readonly SpineSection[] }) {
  return (
    <nav aria-label="On this page" className={styles.wrap}>
      <p className={styles.label}>On this page</p>
      <ul className={styles.list}>
        {sections.map((section) => (
          <li key={section.id}>
            <a className={styles.link} href={`#${section.id}`}>
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
