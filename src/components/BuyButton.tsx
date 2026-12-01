import { forwardRef } from 'react';
import styles from './BuyButton.module.css';

interface BuyButtonProps {
  label: string;
  onClick: (trigger: HTMLButtonElement) => void;
  compact?: boolean;
  tabIndex?: number;
  className?: string;
}

export const BuyButton = forwardRef<HTMLButtonElement, BuyButtonProps>(function BuyButton(
  { label, onClick, compact = false, tabIndex, className = '' },
  ref
) {
  return (
    <button
      ref={ref}
      type="button"
      tabIndex={tabIndex}
      className={`${styles.button} ${compact ? styles.compact : ''} ${className}`.trim()}
      onClick={(e) => onClick(e.currentTarget)}
    >
      {label}
    </button>
  );
});
