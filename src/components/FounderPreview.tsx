import { founder, founderPortraitDescription } from '../content/founder';
import { Button } from './Button';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import styles from './FounderPreview.module.css';

type FounderPreviewProps = {
  onRequestAppointment: () => void;
};

export function FounderPreview({ onRequestAppointment }: FounderPreviewProps) {
  return (
    <Section id="founder" tone="mist" labelledBy="founder-preview-title">
      <div className={`container ${styles.grid}`}>
        <Reveal variant="left" className={styles.portrait}>
          <Photo
            shape="rect"
            width={founder.portrait.width}
            height={founder.portrait.height}
            alt={founder.portrait.alt}
            description={founderPortraitDescription}
            src={founder.portrait.src}
          />
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading level={2} id="founder-preview-title" className={styles.heading}>
              Meet our founder and medical director
            </SectionHeading>
            <h3 className={styles.name}>{founder.name}</h3>
            {founder.titles.map((title) => (
              <p key={title} className={styles.title}>
                {title}
              </p>
            ))}
            <p className={styles.credentials}>{founder.credentialsShort}</p>
          </Reveal>

          <Reveal delay={90}>
            <p className={styles.summary}>{founder.summary}</p>
          </Reveal>

          <Reveal delay={150}>
            <h3 className={styles.glanceHeading}>At a glance</h3>
            <ul className={styles.glanceList}>
              {founder.atAGlance.map((item) => (
                <li key={item.text} className={styles.glanceItem}>
                  {item.text}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={210} className={styles.actions}>
            <Button variant="primary" to="/founder">
              Read his full profile
            </Button>
            <Button
              variant="outline"
              href="#appointment"
              onClick={(event) => {
                event.preventDefault();
                onRequestAppointment();
              }}
            >
              Request an appointment
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
