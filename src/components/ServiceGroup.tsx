import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Service, ServiceGroup as ServiceGroupType } from '../content/services';
import { Reveal } from './Reveal';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import styles from './ServiceGroup.module.css';

type ServiceGroupProps = {
  group: ServiceGroupType;
  services: readonly Service[];
  tone?: 'white' | 'mist';
  children?: ReactNode;
};

export function ServiceGroup({ group, services, tone = 'white', children }: ServiceGroupProps) {
  const headingId = `${group.id}-title`;

  return (
    <Section id={group.id} tone={tone} labelledBy={headingId}>
      <div className="container">
        <Reveal>
          <SectionHeading level={2} id={headingId}>
            {group.title}
          </SectionHeading>
        </Reveal>

        <ul className={styles.rows}>
          {services.map((service, index) => (
            <Reveal as="li" key={service.id} className={styles.row} delay={(index % 4) * 80}>
              <div className={styles.text}>
                <h3 className={styles.name}>{service.name}</h3>
                <p className={styles.desc}>{service.description}</p>
              </div>
              <Link className={styles.link} to={`/?service=${service.id}#contact`}>
                Request an appointment
              </Link>
            </Reveal>
          ))}
        </ul>

        {children}
      </div>
    </Section>
  );
}
