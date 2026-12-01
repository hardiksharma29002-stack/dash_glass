import { PRODUCT_FACTS, formatInr } from '../data/facts';
import styles from './PriceBlock.module.css';

export function PriceBlock() {
  const sale = formatInr(PRODUCT_FACTS.salePriceInr.value);
  const regular = formatInr(PRODUCT_FACTS.regularPriceInr.value);
  const discount = `${PRODUCT_FACTS.discountPercent.value}% off`;

  return (
    <div className={styles.priceBlock} aria-label={`Sale price ${sale}, regular price ${regular}, ${discount}`}>
      <span className={styles.sale}>{sale}</span>
      <span className={styles.regular}>{regular}</span>
      <span className={styles.badge}>{discount}</span>
    </div>
  );
}
