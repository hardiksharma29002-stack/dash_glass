import type { PlateAnalysis } from '../../echo/types';
import type { DemoState } from '../../hooks/useTimeline';
import styles from './Counter.module.css';

interface CounterProps {
  analysis: PlateAnalysis;
  phase: DemoState;
  elapsedMs: number;
  reducedMotion: boolean;
}

const SHOW_FROM: Record<DemoState, boolean> = {
  idle: false,
  wake: false,
  listen: false,
  capture: false,
  analyse: false,
  detect: false,
  answer: true,
  reply: true,
  action: true,
  done: true,
  paused: false
};

export function Counter({ analysis, phase, elapsedMs, reducedMotion }: CounterProps) {
  const visible = SHOW_FROM[phase] || elapsedMs >= 4600;
  const progress = reducedMotion || elapsedMs >= 5600
    ? 1
    : Math.min(1, Math.max(0, (elapsedMs - 4600) / 1000));
  const eased = 1 - Math.pow(1 - progress, 2);
  const shownProtein = visible ? Math.round(analysis.totalProteinG * eased) : 0;

  const sorted = [...analysis.items].sort((a, b) => b.proteinG - a.proteinG);
  const sum = sorted.reduce((acc, item) => acc + item.proteinG, 0) || 1;
  const primary = sorted[0];
  const secondary = sorted[1];
  const primaryPct = primary ? Math.round((primary.proteinG / sum) * 100) : 100;
  const secondaryPct = secondary ? 100 - primaryPct : 0;

  return (
    <div className={styles.card} style={{ opacity: visible ? 1 : 0.45 }}>
      <div className={styles.topRow}>
        <span className={styles.value}>
          {visible ? `about ${shownProtein} g` : '— g'}
        </span>
        <span className={styles.tag}>
          {visible
            ? `estimate, ${analysis.rangeG[0]} to ${analysis.rangeG[1]} g`
            : 'waiting for photo'}
        </span>
      </div>

      <div className={styles.splitTrack} aria-hidden="true">
        <div
          className={styles.segmentPrimary}
          style={{ width: visible ? `${primaryPct}%` : '0%' }}
        />
        {secondary && (
          <div
            className={styles.segmentSecondary}
            style={{ width: visible ? `${secondaryPct}%` : '0%' }}
          />
        )}
      </div>

      <ul className={styles.legend}>
        {sorted.map((item, idx) => (
          <li key={item.name} className={styles.legendItem}>
            <span className={idx === 0 ? styles.swatchPrimary : styles.swatchSecondary} aria-hidden="true" />
            <span>
              {item.name.split('(')[0].trim()}: {visible ? `${item.proteinG.toFixed(1)} g` : '—'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
