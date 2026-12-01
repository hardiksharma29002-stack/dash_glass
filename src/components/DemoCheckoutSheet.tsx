import { useEffect, useRef } from 'react';
import { COPY } from '../data/copy';
import styles from './DemoCheckoutSheet.module.css';

interface DemoCheckoutSheetProps {
  open: boolean;
  onClose: () => void;
  returnFocusTo: HTMLElement | null;
}

function getFocusable(container: HTMLElement): HTMLElement[] {
  const selectors = 'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
  return Array.from(container.querySelectorAll<HTMLElement>(selectors));
}

export function DemoCheckoutSheet({ open, onClose, returnFocusTo }: DemoCheckoutSheetProps) {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const pushedHistoryRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const returnFocusRef = useRef(returnFocusTo);
  returnFocusRef.current = returnFocusTo;

  useEffect(() => {
    if (!open) return;

    const triggerEl = returnFocusRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!pushedHistoryRef.current) {
      window.history.pushState({ demoCheckoutOpen: true }, '');
      pushedHistoryRef.current = true;
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 0);

    const handlePopState = () => {
      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        onCloseRef.current();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === 'Tab' && sheetRef.current) {
        const focusables = getFocusable(sheetRef.current);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;

      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        if (window.history.state && (window.history.state as { demoCheckoutOpen?: boolean }).demoCheckoutOpen) {
          window.history.back();
        }
      }

      if (triggerEl && document.contains(triggerEl)) {
        triggerEl.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={sheetRef}
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-checkout-title"
      >
        <div className={styles.header}>
          <h2 id="demo-checkout-title">{COPY.sheet.title}</h2>
          <button
            type="button"
            className={styles.iconClose}
            aria-label="Close demo checkout"
            onClick={onClose}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className={styles.rows}>
          {COPY.sheet.rows.map((row) => (
            <div key={row.label} className={styles.row}>
              <span className={styles.rowLabel}>{row.label}</span>
              <span className={styles.rowValue}>{row.value}</span>
            </div>
          ))}
        </div>

        <p className={styles.note}>{COPY.sheet.note}</p>

        <button ref={closeBtnRef} type="button" className={styles.closeBtn} onClick={onClose}>
          {COPY.sheet.closeLabel}
        </button>
      </div>
    </div>
  );
}
