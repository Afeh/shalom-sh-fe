import { Phone } from 'lucide-react';
import { Button } from '../components/Button';
import { CountryList } from '../components/CountryList';
import { CredentialList } from '../components/CredentialList';
import { InnovationFeature } from '../components/InnovationFeature';
import { OnThisPage } from '../components/OnThisPage';
import { Photo } from '../components/Photo';
import { PullQuote } from '../components/PullQuote';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { Timeline } from '../components/Timeline';
import { founder, founderPortraitDescription } from '../content/founder';
import { pageSpines } from '../content/pages';
import { primaryPhone } from '../content/site';
import { track } from '../lib/analytics';
import styles from './Founder.module.css';

const APPOINTMENT_LINK = '/?service=neurosurgery#contact';

export function Founder() {
  return (
    <>
      <Section id="intro" tone="white" labelledBy="founder-title">
        <div className={`container ${styles.introGrid}`}>
          <div>
            <Reveal>
              <h1 id="founder-title" tabIndex={-1} className={styles.name}>
                {founder.name}
              </h1>
              {founder.titles.map((title) => (
                <p key={title} className={styles.title}>
                  {title}
                </p>
              ))}
              <p className={styles.credentials}>{founder.credentialsShort}</p>
            </Reveal>

            <Reveal delay={70} className={styles.toc}>
              <OnThisPage sections={pageSpines.founder} />
            </Reveal>

            <Reveal delay={110}>
              <p className={styles.positioning}>{founder.positioning}</p>
              <div className={styles.actions}>
                <Button variant="primary" to={APPOINTMENT_LINK}>
                  {founder.cta.primary}
                </Button>
                <Button
                  variant="outline"
                  href={primaryPhone.tel}
                  icon={<Phone size={20} strokeWidth={1.75} />}
                  onClick={() => track('call_click', { number: 'primary', location: 'founder' })}
                >
                  Call {primaryPhone.display}
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal variant="right" className={styles.portrait}>
            <Photo
              shape="rect"
              width={founder.portrait.width}
              height={founder.portrait.height}
              alt={founder.portrait.alt}
              description={founderPortraitDescription}
              src={founder.portrait.src}
            />
          </Reveal>
        </div>
      </Section>

      <Section id="why-shalom" tone="mist" labelledBy="why-shalom-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="why-shalom-title">
              {founder.whyShalom.heading}
            </SectionHeading>
            {founder.whyShalom.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.body}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={90} className={styles.quote}>
            <PullQuote>{founder.whyShalom.quote}</PullQuote>
            <p className={styles.quoteCaption}>{founder.whyShalom.quoteCaption}</p>
          </Reveal>
        </div>
      </Section>

      <Section id="career" tone="white" labelledBy="career-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="career-title">
              {founder.career.heading}
            </SectionHeading>
            <p className={styles.body}>{founder.career.intro}</p>
          </Reveal>

          <Timeline entries={founder.career.timeline} />

          <Reveal>
            <h3 className={styles.subheading}>{founder.career.responsibilitiesHeading}</h3>
            <ul className={styles.list}>
              {founder.career.responsibilities.map((item) => (
                <li key={item} className={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="training" tone="mist" labelledBy="training-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="training-title">
              {founder.training.heading}
            </SectionHeading>
            <p className={styles.body}>{founder.training.intro}</p>
          </Reveal>

          <CountryList countries={founder.training.countries} />

          <Reveal delay={80}>
            <p className={styles.leadership}>{founder.training.leadershipLine}</p>
            <p className={styles.note}>{founder.training.closing}</p>
          </Reveal>
        </div>
      </Section>

      <Section id="innovation" tone="white" labelledBy="innovation-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="innovation-title">
              {founder.innovation.heading}
            </SectionHeading>
          </Reveal>

          <InnovationFeature innovation={founder.innovation} />

          <Reveal className={styles.research}>
            <h3 className={styles.subheading}>Research</h3>
            <p className={styles.body}>{founder.research.body}</p>
            <h3 className={styles.subheading}>{founder.research.interestsHeading}</h3>
            <ul className={styles.interests}>
              {founder.research.interests.map((interest) => (
                <li key={interest} className={styles.interest}>
                  {interest}
                </li>
              ))}
            </ul>
            <p className={styles.note}>{founder.research.note}</p>
            {founder.research.publicationsUrl ? (
              <a
                className={styles.externalLink}
                href={founder.research.publicationsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                See publications
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </Reveal>
        </div>
      </Section>

      <Section id="qualifications" tone="mist" labelledBy="qualifications-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="qualifications-title">
              Qualifications
            </SectionHeading>
            <CredentialList credentials={founder.credentialsFull} />
          </Reveal>

          <Reveal delay={80} className={styles.faith}>
            <SectionHeading level={2} id="faith-title">
              {founder.faithAndService.heading}
            </SectionHeading>
            <p className={styles.body}>{founder.faithAndService.body}</p>
          </Reveal>

          <Reveal delay={120}>
            <div className={styles.ctaBand}>
              <h2 className={styles.ctaHeading}>{founder.cta.heading}</h2>
              <div className={styles.actions}>
                <Button variant="primary" to={APPOINTMENT_LINK}>
                  {founder.cta.primary}
                </Button>
                <Button
                  variant="emergency"
                  href={primaryPhone.tel}
                  icon={<Phone size={20} strokeWidth={1.75} />}
                  onClick={() => track('call_click', { number: 'primary', location: 'founder' })}
                >
                  {founder.cta.secondary}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
