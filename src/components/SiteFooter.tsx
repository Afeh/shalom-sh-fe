import { site } from '../content/site';
import { track } from '../lib/analytics';
import { cx } from '../lib/cx';
import { scrollToSection } from '../lib/scroll';
import { Brand } from './Brand';
import { OutlinedCross } from './OutlinedCross';
import styles from './SiteFooter.module.css';

type SiteFooterProps = {
  onOpenPrivacy: () => void;
};

export function SiteFooter({ onOpenPrivacy }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={cx(styles.footer, 'on-navy')}>
      <OutlinedCross className={styles.cross} size={200} tone="white" />

      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <Brand variant="footer" tone="white" />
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

          <nav aria-label={site.footer.navLabel}>
            <ul className={styles.navList}>
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    className={styles.navLink}
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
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
