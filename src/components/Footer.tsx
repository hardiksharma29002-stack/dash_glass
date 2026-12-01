import { COPY } from '../data/copy';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.logoRow}>
          <div>
            <img
              src="/images/dash/logo-f1.webp"
              alt="Dash Glasses"
              width={78}
              height={22}
              loading="lazy"
              className={`${styles.logo} ${styles.logoLight}`}
            />
            <img
              src="/images/dash/logo-f2.webp"
              alt="Dash Glasses"
              width={78}
              height={22}
              loading="lazy"
              className={`${styles.logo} ${styles.logoDark}`}
            />
          </div>

          <a
            href={COPY.footer.officialLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.officialLink}
          >
            {COPY.footer.officialLinkLabel}
          </a>
        </div>

        <div className={styles.lines}>
          <p>{COPY.footer.conceptNotice}</p>
          <p>{COPY.footer.factCheck}</p>
          <p>
            {COPY.footer.dashCredits} {COPY.footer.foodCredit}
          </p>
        </div>
      </div>
    </footer>
  );
}
