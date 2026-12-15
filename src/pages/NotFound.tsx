import { Button } from '../components/Button';
import { PhoneLink } from '../components/PhoneLink';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { site } from '../content/site';
import styles from './NotFound.module.css';

export function NotFound() {
  return (
    <Section tone="white" labelledBy="not-found-title">
      <div className={`container ${styles.narrow}`}>
        <Reveal>
          <p className={styles.code}>404</p>
          <h1 id="not-found-title" tabIndex={-1} className={styles.title}>
            Page not found
          </h1>
          <p className={styles.body}>
            The page you were looking for has moved or no longer exists. If this is an emergency,
            call us now.
          </p>

          <div className={styles.phones}>
            {site.phones.map((phone) => (
              <PhoneLink
                key={phone.id}
                phone={phone}
                location="not-found"
                size="large"
                variant="light"
              />
            ))}
          </div>

          <div className={styles.actions}>
            <Button variant="primary" to="/">
              Back to home
            </Button>
            <Button variant="outline" to="/services">
              See our services
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
