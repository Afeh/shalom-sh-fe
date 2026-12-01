import { Photo } from '../components/Photo';
import { PullQuote } from '../components/PullQuote';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { site } from '../content/site';
import { cx } from '../lib/cx';
import styles from './Outreach.module.css';

export function Outreach() {
  return (
    <Section id="outreach" tone="white" labelledBy="outreach-title">
      <div className={cx('container', styles.grid)}>
        <Reveal as="figure" variant="left" className={styles.visual}>
          <Photo
            shape="circle"
            width={320}
            height={320}
            alt="A SEHCO outreach clinic in the community"
            description={site.outreach.photoDescription}
          />
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading level={2} id="outreach-title">
              {site.outreach.heading}
            </SectionHeading>
            <p className={styles.body}>{site.outreach.body}</p>
            <p className={styles.clarity}>{site.outreach.clarity}</p>
          </Reveal>
          <Reveal className={styles.quote} delay={140}>
            <PullQuote>{site.outreach.quote}</PullQuote>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
