import { PhoneLink } from '../components/PhoneLink';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { site } from '../content/site';
import styles from './EmergencyStrip.module.css';

export function EmergencyStrip() {
  return (
    <Section id="emergency" tone="white" spacing="none" ariaLabel="Emergency contact">
      <div className="container">
        <Reveal variant="zoom" className={`${styles.bar} on-navy`}>
          <div>
            <p className={styles.text}>{site.emergency.text}</p>
            <p className={styles.note}>{site.emergency.note}</p>
          </div>
          <div className={styles.phones}>
            {site.phones.map((phone) => (
              <PhoneLink
                key={phone.id}
                phone={phone}
                location="emergency-strip"
                variant="onNavy"
                size="large"
              />
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
