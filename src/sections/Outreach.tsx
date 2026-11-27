import { Photo } from '../components/Photo';
import { PullQuote } from '../components/PullQuote';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { site } from '../content/site';
import { cx } from '../lib/cx';
import styles from './Outreach.module.css';

export function Outreach() {
  return (
    <Section id="outreach" tone="white" labelledBy="outreach-title">
      <div className={cx('container', styles.grid)}>
        <div className={styles.visual}>
          <Photo
            shape="circle"
            width={320}
            height={320}
            alt="A SEHCO outreach clinic in the community"
            description={site.outreach.photoDescription}
          />
        </div>

        <div>
          <SectionHeading level={2} id="outreach-title">
            {site.outreach.heading}
          </SectionHeading>
          <p className={styles.body}>{site.outreach.body}</p>
          <p className={styles.clarity}>{site.outreach.clarity}</p>
          <div className={styles.quote}>
            <PullQuote>{site.outreach.quote}</PullQuote>
          </div>
        </div>
      </div>
    </Section>
  );
}
