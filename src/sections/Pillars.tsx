import { pillars } from '../content/about';
import { site } from '../content/site';
import { PillarGrid } from '../components/PillarGrid';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import styles from './Pillars.module.css';

export function Pillars() {
  return (
    <Section id="values" tone="white" labelledBy="values-title">
      <div className="container">
        <Reveal>
          <SectionHeading level={2} id="values-title">
            {site.pillars.heading}
          </SectionHeading>
          <p className={styles.intro}>{site.pillars.intro}</p>
        </Reveal>

        <PillarGrid items={pillars} />
      </div>
    </Section>
  );
}
