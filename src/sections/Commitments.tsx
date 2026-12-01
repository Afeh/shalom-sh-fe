import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { site } from '../content/site';
import styles from './Commitments.module.css';

export function Commitments() {
  return (
    <Section id="commitments" tone="white" labelledBy="commitments-title">
      <div className="container">
        <Reveal>
          <SectionHeading level={2} id="commitments-title">
            {site.commitments.heading}
          </SectionHeading>
          <p className={styles.intro}>{site.commitments.intro}</p>
        </Reveal>

        <ul className={styles.grid}>
          {site.commitments.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 3) * 90}>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemBody}>{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
