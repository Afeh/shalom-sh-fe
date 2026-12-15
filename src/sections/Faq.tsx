import { FaqList } from '../components/FaqList';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SectionHeading } from '../components/SectionHeading';
import { faqCopy, faqItems } from '../content/faq';
import styles from './Faq.module.css';

export function Faq() {
  return (
    <Section id="faq" tone="white" labelledBy="faq-title">
      <div className="container">
        <Reveal className={styles.head}>
          <SectionHeading level={2} id="faq-title">
            {faqCopy.heading}
          </SectionHeading>
          <p className={styles.intro}>{faqCopy.intro}</p>
        </Reveal>
        <Reveal delay={80}>
          <FaqList items={faqItems} />
        </Reveal>
      </div>
    </Section>
  );
}
