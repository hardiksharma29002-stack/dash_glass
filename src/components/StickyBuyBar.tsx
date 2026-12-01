import { COPY } from '../data/copy';
import { PRODUCT_FACTS, formatInr } from '../data/facts';
import { BuyButton } from './BuyButton';
import styles from './StickyBuyBar.module.css';

interface StickyBuyBarProps {
  visible: boolean;
  onBuyClick: (trigger: HTMLButtonElement) => void;
}

export function StickyBuyBar({ visible, onBuyClick }: StickyBuyBarProps) {
  return (
    <div
      className={`${styles.bar} ${visible ? styles.barVisible : ''}`}
      aria-hidden={!visible}
      data-testid="sticky-buy-bar"
    >
      <div className={styles.inner}>
        <div className={styles.meta}>
          <span className={styles.title}>Dash Echo</span>
          <span className={styles.price}>{formatInr(PRODUCT_FACTS.salePriceInr.value)}</span>
        </div>
        <BuyButton
          label={COPY.hero.cta}
          compact
          tabIndex={visible ? 0 : -1}
          onClick={onBuyClick}
        />
      </div>
    </div>
  );
}
