import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand} aria-label="Dash Echo for runners home">
          <img
            src="/images/dash/logo-f1.webp"
            alt="Dash Glasses"
            width={86}
            height={24}
            className={`${styles.logo} ${styles.logoLight}`}
          />
          <img
            src="/images/dash/logo-f2.webp"
            alt="Dash Glasses"
            width={86}
            height={24}
            className={`${styles.logo} ${styles.logoDark}`}
          />
          <span className={styles.context}>Echo for runners</span>
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
