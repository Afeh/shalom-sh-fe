import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { site } from '../content/site';
import { cx } from '../lib/cx';
import styles from './Approach.module.css';

export function Approach() {
  return (
    <Section id="approach" tone="white" labelledBy="approach-title">
      <div className={cx('container', styles.grid)}>
        <div>
          <Reveal>
            <SectionHeading level={2} id="approach-title">
              {site.approach.heading}
            </SectionHeading>
          </Reveal>

          <ul className={styles.principles}>
            {site.approach.principles.map((principle, index) => (
              <Reveal as="li" key={principle.title} delay={index * 70}>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleBody}>{principle.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal variant="right" className={styles.panel}>
          <div>
            <h3 className={styles.panelTitle}>{site.approach.visionLabel}</h3>
            <p className={styles.panelBody}>{site.approach.vision}</p>
          </div>
          <div>
            <h3 className={styles.panelTitle}>{site.approach.missionLabel}</h3>
            <p className={styles.panelBody}>{site.approach.mission}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
