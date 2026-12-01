import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm';
import { MapEmbed } from '../components/MapEmbed';
import { PhoneLink } from '../components/PhoneLink';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { site } from '../content/site';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import { mapsDirectionsUrl, whatsappUrl } from '../lib/scroll';
import styles from './Contact.module.css';

type ContactProps = {
  preselect?: { service: string; nonce: number };
  onOpenPrivacy: () => void;
};

const details = site.contact.details;

export function Contact({ preselect, onOpenPrivacy }: ContactProps) {
  return (
    <Section id="contact" tone="mist" labelledBy="contact-title">
      <div className={cx('container', styles.grid)}>
        <div>
          <Reveal>
            <SectionHeading level={2} id="contact-title">
              {site.contact.heading}
            </SectionHeading>
          </Reveal>

          <ul className={styles.details}>
            <Reveal as="li" className={styles.detail} delay={40}>
              <MapPin className={styles.detailIcon} size={24} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className={styles.detailLabel}>{details.addressLabel}</p>
                <p className={styles.detailValue}>{site.address.full}</p>
                <a
                  className={styles.detailLink}
                  href={mapsDirectionsUrl(site.address.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('directions_click', { location: 'contact' })}
                >
                  {details.directions}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <MapEmbed />
              </div>
            </Reveal>

            <Reveal as="li" className={styles.detail} delay={90}>
              <Phone className={styles.detailIcon} size={24} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className={styles.detailLabel}>{details.phonesLabel}</p>
                <div className={styles.phoneList}>
                  {site.phones.map((phone) => (
                    <PhoneLink key={phone.id} phone={phone} location="contact" withIcon={false} />
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal as="li" className={styles.detail} delay={140}>
              <MessageCircle
                className={styles.detailIcon}
                size={24}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <a
                  className={styles.detailValue}
                  href={whatsappUrl(site.whatsapp.number, site.whatsapp.prefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', { location: 'contact' })}
                >
                  {details.whatsappLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </Reveal>

            <Reveal as="li" className={styles.detail} delay={190}>
              <Mail className={styles.detailIcon} size={24} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className={styles.detailLabel}>{details.emailLabel}</p>
                <a className={styles.detailValue} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
            </Reveal>

            <Reveal as="li" className={styles.detail} delay={240}>
              <Clock className={styles.detailIcon} size={24} strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className={styles.detailLabel}>{details.hoursLabel}</p>
                <p className={cx(styles.detailValue, styles.detailValueMuted)}>{details.hours}</p>
              </div>
            </Reveal>
          </ul>
        </div>

        <Reveal
          variant="right"
          delay={120}
          className={styles.formPanel}
          id="appointment"
          aria-labelledby="appointment-title"
        >
          <h3 className={styles.formHeading} id="appointment-title" tabIndex={-1}>
            {site.contact.form.heading}
          </h3>
          <p className={styles.formHelper}>{site.contact.form.helper}</p>
          <AppointmentForm preselect={preselect} onOpenPrivacy={onOpenPrivacy} />
        </Reveal>
      </div>
    </Section>
  );
}
