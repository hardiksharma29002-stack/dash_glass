import { COPY } from '../data/copy';
import styles from './FaqItem.module.css';

export function FaqItem() {
  return (
    <div id="faq" className={styles.wrap}>
      <h2 id="faq-heading">{COPY.faq.h2}</h2>

      <div className={styles.list}>
        {COPY.faq.items.map((item) => (
          <details key={item.q} className={styles.item}>
            <summary className={styles.summary}>
              <span>{item.q}</span>
              <svg
                className={styles.chevron}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className={styles.answer}>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
