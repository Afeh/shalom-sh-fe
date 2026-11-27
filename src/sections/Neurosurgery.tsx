import { Button } from '../components/Button';
import { Photo } from '../components/Photo';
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
        <div className={cx(styles.panel, 'on-navy')}>
          <div className={styles.inner}>
            <div>
              <SectionHeading level={2} id="neurosurgery-title">
                {site.neurosurgery.heading}
              </SectionHeading>
              <p className={styles.body}>{site.neurosurgery.body}</p>

              <ul className={styles.facts}>
                {site.neurosurgery.facts.map((fact) => (
                  <li key={fact.title}>
                    <h3 className={styles.factTitle}>{fact.title}</h3>
                    <p className={styles.factBody}>{fact.body}</p>
                  </li>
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
              <Photo
                shape="rect"
                width={1200}
                height={800}
                alt="The operating theatre and surgical microscope"
                description={site.neurosurgery.photoDescription}
              />

              <div>
                <h3 className={styles.stepsTitle}>{site.neurosurgery.stepsHeading}</h3>
                <ol className={styles.stepsList}>
                  {site.neurosurgery.steps.map((step) => (
                    <li key={step.title}>
                      <div>
                        <span className={styles.stepTitle}>{step.title}</span>
                        <p className={styles.stepBody}>{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
