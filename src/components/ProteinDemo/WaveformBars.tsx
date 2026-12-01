import styles from './WaveformBars.module.css';

interface WaveformBarsProps {
  active: boolean;
  label?: string;
}

export function WaveformBars({ active, label }: WaveformBarsProps) {
  return (
    <span
      className={`${styles.wave} ${active ? styles.active : ''}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className={styles.bar} />
      <span className={styles.bar} />
      <span className={styles.bar} />
      <span className={styles.bar} />
      <span className={styles.bar} />
    </span>
  );
}
