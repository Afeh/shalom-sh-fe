import { Link } from 'react-router-dom';
import { PillarGrid } from '../components/PillarGrid';
import { OnThisPage } from '../components/OnThisPage';
import { PullQuote } from '../components/PullQuote';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { about, pillars } from '../content/about';
import { pageSpines } from '../content/pages';
import styles from './About.module.css';

export function About() {
  return (
    <>
      <Section id="story" tone="white" labelledBy="about-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <h1 id="about-title" tabIndex={-1} className={styles.title}>
              {about.title}
            </h1>
          </Reveal>

          <Reveal delay={60} className={styles.toc}>
            <OnThisPage sections={pageSpines.about} />
          </Reveal>

          <Reveal delay={90}>
            {about.story.map((paragraph) => (
              <p key={paragraph} className={styles.body}>
                {paragraph}
              </p>
            ))}
            <Link className={styles.link} to="/founder">
              {about.founderLink}
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section id="vision-mission" tone="mist" labelledBy="vision-mission-title">
        <div className="container">
          <Reveal>
            <SectionHeading level={2} id="vision-mission-title">
              Vision and mission
            </SectionHeading>
          </Reveal>

          <div className={styles.panels}>
            <Reveal className={styles.panel}>
              <h3 className={styles.panelTitle}>{about.vision.label}</h3>
              <p className={styles.panelBody}>{about.vision.body}</p>
            </Reveal>

            <Reveal className={styles.panel} delay={90}>
              <h3 className={styles.panelTitle}>{about.mission.label}</h3>
              {about.mission.body.split('\n\n').map((paragraph) => (
                <p key={paragraph} className={styles.panelBody}>
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      <Section id="philosophy" tone="white" labelledBy="philosophy-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="philosophy-title">
              {about.philosophy.heading}
            </SectionHeading>
            <p className={styles.body}>{about.philosophy.body}</p>
          </Reveal>

          <Reveal delay={90} className={styles.quote}>
            <PullQuote>{about.philosophy.quote}</PullQuote>
            <p className={styles.note}>{about.philosophy.note}</p>
          </Reveal>
        </div>
      </Section>

      <Section id="pillars" tone="mist" labelledBy="pillars-title">
        <div className="container">
          <Reveal>
            <SectionHeading level={2} id="pillars-title">
              {about.pillars.heading}
            </SectionHeading>
          </Reveal>

          <PillarGrid items={pillars} />
        </div>
      </Section>

      <Section id="sehco" tone="white" labelledBy="sehco-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="sehco-title">
              {about.sehco.heading}
            </SectionHeading>
            <p className={styles.body}>{about.sehco.body}</p>
            <p className={styles.note}>{about.sehco.clarity}</p>
          </Reveal>
        </div>
      </Section>

      <Section id="commitment" tone="navy" labelledBy="commitment-title">
        <div className={`container ${styles.narrow}`}>
          <Reveal>
            <SectionHeading level={2} id="commitment-title">
              {about.commitment.heading}
            </SectionHeading>
            <p className={styles.body}>{about.commitment.body}</p>
          </Reveal>

          <Reveal delay={90}>
            <p className={styles.closing}>{about.commitment.closing}</p>
            <p className={styles.tagline}>{about.commitment.tagline}</p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
