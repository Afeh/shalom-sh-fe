import { Phone } from 'lucide-react';
import { Button } from '../components/Button';
import { OutlinedCross } from '../components/OutlinedCross';
import { Photo } from '../components/Photo';
import { Section } from '../components/Section';
import { primaryPhone, site } from '../content/site';
import { useParallax } from '../hooks/useParallax';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import { mapsDirectionsUrl, scrollToSection } from '../lib/scroll';
import styles from './Hero.module.css';

export function Hero() {
  const visualRef = useParallax<HTMLDivElement>(0.14);

  return (
    <Section id="top" tone="white" spacing="none" labelledBy="hero-title" className={styles.hero}>
      <div className={styles.pad}>
        <div className={cx('container', styles.grid)}>
          <div className={styles.copy}>
            <h1 id="hero-title" className={styles.brandTitle} tabIndex={-1}>
              {site.name}
            </h1>
            <h2 className={styles.headline}>{site.hero.h1}</h2>
            <p className={styles.sub}>{site.hero.sub}</p>

            <div className={styles.actions}>
              <Button
                variant="emergency"
                href={primaryPhone.tel}
                icon={<Phone size={20} strokeWidth={1.75} />}
                onClick={() => track('call_click', { number: 'primary', location: 'hero' })}
              >
                {site.hero.primaryCta}
              </Button>
              <Button
                variant="outline"
                href="#appointment"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection('appointment');
                }}
              >
                {site.hero.secondaryCta}
              </Button>
            </div>

            <p className={styles.address}>
              {site.address.full}{' '}
              <a
                href={mapsDirectionsUrl(site.address.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('directions_click', { location: 'hero' })}
              >
                {site.hero.directions}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>

          <div className={styles.visual} ref={visualRef}>
            <div className={styles.halo} aria-hidden="true" />
            <div className={styles.circle}>
              <Photo
                shape="circle"
                width={520}
                height={520}
                alt="The hospital building and entrance on Bodija-Ashi Road"
                description={site.hero.photoDescription}
                src="/assets/hospital-outside.jpg"
                priority
              />
            </div>
            <OutlinedCross className={styles.cross} size={104} />
            <a
              className={styles.chip}
              href="#emergency"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('emergency');
              }}
            >
              <span className={styles.dot} aria-hidden="true" />
              {site.hero.statusChip}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
