import {
  Ambulance,
  Baby,
  Bone,
  Brain,
  FlaskConical,
  HeartHandshake,
  Microscope,
  Scissors,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';
import { PhoneLink } from '../components/PhoneLink';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { site, type Service } from '../content/site';
import { cx } from '../lib/cx';
import { scrollToSection } from '../lib/scroll';
import styles from './Services.module.css';

const ICONS: Record<Service['icon'], LucideIcon> = {
  brain: Brain,
  stethoscope: Stethoscope,
  scissors: Scissors,
  baby: Baby,
  bone: Bone,
  heartHandshake: HeartHandshake,
  flask: FlaskConical,
  microscope: Microscope,
  ambulance: Ambulance,
};

export function Services() {
  const { tiles } = site.services;

  return (
    <Section id="services" tone="white" labelledBy="services-title">
      <div className="container">
        <div className={styles.head}>
          <SectionHeading level={2} id="services-title">
            {site.services.heading}
          </SectionHeading>
          <p className={styles.intro}>{site.services.intro}</p>
        </div>

        <div className={styles.grid}>
          {tiles.map((tile) => {
            const Icon = ICONS[tile.icon];

            if (tile.featured) {
              return (
                <article key={tile.id} className={cx(styles.tile, styles.featured)}>
                  <span className={styles.chip} aria-hidden="true">
                    <Icon size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className={styles.featureTitle}>{tile.name}</h3>
                  <p className={styles.desc}>{tile.description}</p>
                  <a
                    className={styles.featureLink}
                    href="#neurosurgery"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection('neurosurgery');
                    }}
                  >
                    {site.services.featureLink}
                  </a>
                </article>
              );
            }

            return (
              <article key={tile.id} className={cx(styles.tile, tile.wide && styles.wide)}>
                <span className={styles.chip} aria-hidden="true">
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <h3 className={styles.tileTitle}>{tile.name}</h3>
                <p className={styles.desc}>{tile.description}</p>
              </article>
            );
          })}

          <article className={cx(styles.tile, styles.emergency)}>
            <div className={styles.emergencyMain}>
              <span className={cx(styles.chip, styles.emergencyChip)} aria-hidden="true">
                <Ambulance size={24} strokeWidth={1.75} />
              </span>
              <div>
                <h3 className={styles.tileTitle}>{site.services.emergencyName}</h3>
                <p className={styles.desc}>{site.services.emergencyDescription}</p>
              </div>
            </div>
            <div className={styles.emergencyPhones}>
              {site.phones.map((phone) => (
                <PhoneLink key={phone.id} phone={phone} location="services-emergency" />
              ))}
            </div>
          </article>
        </div>
      </div>
    </Section>
  );
}
