import styles from './TrustRow.module.css';

interface TrustRowProps {
  items: readonly string[];
}

export function TrustRow({ items }: TrustRowProps) {
  return (
    <ul className={styles.list} aria-label="Delivery and warranty terms">
      {items.map((item) => (
        <li key={item} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
