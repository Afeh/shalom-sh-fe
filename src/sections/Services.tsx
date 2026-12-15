import {
  Activity,
  Ambulance,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  HeartHandshake,
  Scissors,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhoneLink } from '../components/PhoneLink';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { SERVICE_COUNT, findService, homeBento } from '../content/services';
import { site } from '../content/site';
import { cx } from '../lib/cx';
import { scrollToSection } from '../lib/scroll';
import styles from './Services.module.css';

const ICONS: Record<string, LucideIcon> = {
  neurosurgery: Brain,
  neurology: Activity,
  'orthopaedics-trauma-surgery': Bone,
  'obstetrics-gynaecology': HeartHandshake,
  'paediatrics-child-health': Baby,
  surgery: Scissors,
  'medicine-diagnostics': Stethoscope,
  'all-services': ArrowRight,
};

const TILE_COPY: Record<string, { name: string; description: string }> = {
  surgery: {
    name: 'Surgery',
    description: 'General, paediatric, urological and minimally invasive surgery.',
  },
  'medicine-diagnostics': {
    name: 'Medicine and laboratory',
    description: 'Internal medicine consultations and diagnostic laboratory services.',
  },
  'all-services': {
    name: `All ${SERVICE_COUNT} services`,
    description: 'See every service, grouped by department.',
  },
};

export function Services() {
  return (
    <Section id="services" tone="white" labelledBy="services-title">
      <div className="container">
        <Reveal className={styles.head}>
          <SectionHeading level={2} id="services-title">
            {site.services.heading}
          </SectionHeading>
          <p className={styles.intro}>{site.services.intro}</p>
        </Reveal>

        <div className={styles.grid}>
          {homeBento.map((tile, index) => {
            const Icon = ICONS[tile.id] ?? Stethoscope;
            const delay = (index % 4) * 120;

            if (tile.kind === 'link') {
              return (
                <Reveal
                  as="article"
                  key={tile.id}
                  variant="rise"
                  delay={delay}
                  className={cx(styles.cell, styles.wideCell)}
                >
                  <Link to="/services" className={cx(styles.tile, styles.linkTile)}>
                    <span className={styles.chip} aria-hidden="true">
                      <Icon size={24} strokeWidth={1.75} />
                    </span>
                    <h3 className={styles.tileTitle}>{TILE_COPY[tile.id]?.name}</h3>
                    <p className={styles.desc}>{TILE_COPY[tile.id]?.description}</p>
                  </Link>
                </Reveal>
              );
            }

            if (tile.kind === 'group') {
              const copy = TILE_COPY[tile.id];
              return (
                <Reveal
                  as="article"
                  key={tile.id}
                  variant="rise"
                  delay={delay}
                  className={cx(styles.cell, styles.wideCell)}
                >
                  <div className={styles.tile}>
                    <span className={styles.chip} aria-hidden="true">
                      <Icon size={24} strokeWidth={1.75} />
                    </span>
                    <h3 className={styles.tileTitle}>{copy?.name}</h3>
                    <p className={styles.desc}>{copy?.description}</p>
                  </div>
                </Reveal>
              );
            }

            const service = findService(tile.serviceIds[0] ?? '');

            if (!service) return null;

            if (tile.id === 'neurosurgery') {
              return (
                <Reveal
                  as="article"
                  key={tile.id}
                  variant="rise"
                  className={styles.featuredCell}
                >
                  <div className={cx(styles.tile, styles.featured)}>
                    <span className={styles.chip} aria-hidden="true">
                      <Icon size={24} strokeWidth={1.75} />
                    </span>
                    <h3 className={styles.featureTitle}>{service.name}</h3>
                    <p className={styles.desc}>{service.description}</p>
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
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal
                as="article"
                key={tile.id}
                variant="rise"
                delay={delay}
                className={styles.cell}
              >
                <div className={styles.tile}>
                  <span className={styles.chip} aria-hidden="true">
                    <Icon size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className={styles.tileTitle}>{service.name}</h3>
                  <p className={styles.desc}>{service.description}</p>
                </div>
              </Reveal>
            );
          })}

          <Reveal
            as="article"
            variant="zoom"
            delay={120}
            className={styles.emergencyCell}
          >
            <div className={cx(styles.tile, styles.emergency)}>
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
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
