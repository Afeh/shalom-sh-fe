import { Link } from 'react-router-dom';
import { footerNav } from '../content/pages';
import { site } from '../content/site';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import { Brand } from './Brand';
import { OutlinedCross } from './OutlinedCross';
import styles from './SiteFooter.module.css';

type SiteFooterProps = {
  onOpenPrivacy: () => void;
};

export function SiteFooter({ onOpenPrivacy }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const registrations = site.registrations.filter((entry) => entry.value.trim() !== '');

  return (
    <footer className={cx(styles.footer, 'on-navy')}>
      <OutlinedCross className={styles.cross} size={200} tone="white" />

      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <Brand variant="footer" tone="white" />
            <p className={styles.tagline}>{site.tagline}</p>
            <div className={styles.contact}>
              <p>{site.address.full}</p>
              {site.phones.map((phone) => (
                <a
                  key={phone.id}
                  href={phone.tel}
                  onClick={() => track('call_click', { number: phone.id, location: 'footer' })}
                >
                  {phone.display}
                </a>
              ))}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>

          <nav aria-label={site.footer.navLabel} className={styles.groups}>
            <div className={styles.group}>
              <p className={styles.groupHeading}>{site.footer.hospitalHeading}</p>
              <ul className={styles.navList}>
                {footerNav.map((item) => (
                  <li key={item.id}>
                    <Link className={styles.navLink} to={item.to}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {registrations.length > 0 ? (
              <div className={styles.group}>
                <p className={styles.groupHeading}>{site.footer.registrationsHeading}</p>
                <ul className={styles.navList}>
                  {registrations.map((entry) => (
                    <li key={entry.label} className={styles.registration}>
                      {entry.label}: {entry.value}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </nav>
        </div>

        <p className={styles.subsidiary}>{site.footer.subsidiary}</p>

        <div className={styles.bottom}>
          <p>
            © {year} {site.footer.legalName}
          </p>
          <button type="button" className={styles.privacyButton} onClick={onOpenPrivacy}>
            {site.footer.privacy}
          </button>
        </div>

        <p className={styles.disclaimer}>{site.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
