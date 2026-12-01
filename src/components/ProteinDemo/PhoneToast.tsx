import styles from './PhoneToast.module.css';

interface PhoneToastProps {
  visible: boolean;
  totalProteinG: number;
}

export function PhoneToast({ visible, totalProteinG }: PhoneToastProps) {
  return (
    <div
      className={`${styles.toast} ${visible ? styles.toastVisible : ''}`}
      aria-hidden={!visible}
      data-testid="phone-toast"
    >
      <span className={styles.badge} aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <span>Logged to breakfast: about {totalProteinG} g protein</span>
    </div>
  );
}
