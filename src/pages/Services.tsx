import { Faq } from '../sections/Faq';
import { OnThisPage } from '../components/OnThisPage';
import { PhoneLink } from '../components/PhoneLink';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceGroup } from '../components/ServiceGroup';
import { pageSpines } from '../content/pages';
import { serviceGroups, servicesInGroup } from '../content/services';
import { primaryPhone, secondaryPhone, site } from '../content/site';
import styles from './Services.module.css';

const TONES = ['white', 'mist'] as const;

export function ServicesPage() {
  return (
    <>
      <Section id="services-overview" tone="white" labelledBy="services-title" className={styles.overview}>
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <h1 id="services-title" tabIndex={-1} className={styles.title}>
              Our services
            </h1>
            <p className={styles.lede}>
              Specialist and general care, with emergency services open 24 hours a day.
            </p>
          </Reveal>

          <Reveal delay={70} className={styles.toc}>
            <OnThisPage sections={pageSpines.services} />
          </Reveal>
        </div>
      </Section>

      {serviceGroups.map((group, index) => {
        const items = servicesInGroup(group.id);
        if (items.length === 0) return null;

        return (
          <ServiceGroup
            key={group.id}
            group={group}
            services={items}
            tone={TONES[index % 2] ?? 'white'}
          >
            {group.id === 'emergency' ? (
              <Reveal className={styles.emergencyLine}>
                <p>
                  In an emergency, call{' '}
                  <PhoneLink phone={primaryPhone} location="services-page" /> or{' '}
                  <PhoneLink phone={secondaryPhone} location="services-page" />.
                </p>
              </Reveal>
            ) : null}
          </ServiceGroup>
        );
      })}

      <Section id="how-to-be-seen" tone="mist" labelledBy="how-to-be-seen-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="how-to-be-seen-title">
              How to be seen
            </SectionHeading>
          </Reveal>

          <ol className={styles.steps}>
            {site.neurosurgery.steps.map((step, index) => (
              <Reveal as="li" key={step.title} className={styles.step} delay={index * 90}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={100}>
            <h3 className={styles.subheading}>What to bring</h3>
            <p className={styles.body}>
              If you have scans, test results or a referral letter, please bring them.
            </p>
            <ul className={styles.bullets}>
              <li>Means of identification</li>
              <li>Previous scans and test results</li>
              <li>A list of your medicines</li>
              <li>A referral letter, if you have one</li>
            </ul>
          </Reveal>

          <Reveal delay={140}>
            <h3 className={styles.subheading}>For referring doctors</h3>
            <p className={styles.body}>
              Clinicians who wish to refer a patient can call{' '}
              <PhoneLink phone={primaryPhone} location="services-page" /> or email{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>. Please send a short summary, relevant
              scans and test results, and a contact number. Our team will confirm the appointment and
              what to send back.
            </p>
          </Reveal>

          <Reveal delay={160}>
            <p className={styles.closing}>
              Our departments are supported by experienced medical professionals, including
              specialists with extensive clinical and academic experience from the University College
              Hospital, Ibadan, and other reputable institutions.
            </p>
          </Reveal>
        </div>
      </Section>

      <Faq />
    </>
  );
}
