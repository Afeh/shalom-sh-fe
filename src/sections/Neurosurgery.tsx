import { Button } from '../components/Button';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { site } from '../content/site';
import { cx } from '../lib/cx';
import styles from './Neurosurgery.module.css';

type NeurosurgeryProps = {
  onRequestConsultation: () => void;
};

export function Neurosurgery({ onRequestConsultation }: NeurosurgeryProps) {
  return (
    <Section id="neurosurgery" tone="white" labelledBy="neurosurgery-title">
      <div className="container">
        <Reveal variant="zoom" className={cx(styles.panel, 'on-navy')}>
          <div className={styles.inner}>
            <div>
              <Reveal>
                <SectionHeading level={2} id="neurosurgery-title" className={styles.heading}>
                  {site.neurosurgery.heading}
                </SectionHeading>
                <p className={styles.body}>{site.neurosurgery.body}</p>
              </Reveal>

              <ul className={styles.facts}>
                {site.neurosurgery.facts.map((fact, index) => (
                  <Reveal as="li" key={fact.title} delay={120 + index * 90}>
                    <h3 className={styles.factTitle}>{fact.title}</h3>
                    <p className={styles.factBody}>{fact.body}</p>
                  </Reveal>
                ))}
              </ul>

              <Button
                variant="outlineOnDark"
                href="#contact"
                className={styles.cta}
                onClick={(event) => {
                  event.preventDefault();
                  onRequestConsultation();
                }}
              >
                {site.neurosurgery.cta}
              </Button>
            </div>

            <div className={styles.side}>
              <Reveal variant="right" delay={160}>
                <Photo
                  shape="rect"
                  width={1200}
                  height={800}
                  alt="The interior of Shalom Specialist Hospital"
                  description={site.neurosurgery.photoDescription}
                  src="/assets/hospital-inside.jpg"
                />
              </Reveal>

              <div>
                <h3 className={styles.stepsTitle}>{site.neurosurgery.stepsHeading}</h3>
                <ol className={styles.stepsList}>
                  {site.neurosurgery.steps.map((step, index) => (
                    <Reveal as="li" key={step.title} delay={220 + index * 100}>
                      <div>
                        <span className={styles.stepTitle}>{step.title}</span>
                        <p className={styles.stepBody}>{step.body}</p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
