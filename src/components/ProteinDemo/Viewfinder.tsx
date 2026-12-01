import { useEffect, useState } from 'react';
import { PLATES, type PlateSpec } from '../../data/nutrition';
import type { PlateAnalysis } from '../../echo/types';
import type { DemoState } from '../../hooks/useTimeline';
import { DetectionPin } from './DetectionPin';
import styles from './Viewfinder.module.css';

interface ViewfinderProps {
  plate: PlateSpec;
  analysis: PlateAnalysis;
  phase: DemoState;
  elapsedMs: number;
  reducedMotion: boolean;
  debugMode: boolean;
  caption: string;
  chipLabel: string;
  onStartDemo: () => void;
}

const PHASE_ORDER: Record<DemoState, number> = {
  idle: 0,
  wake: 1,
  listen: 2,
  capture: 3,
  analyse: 4,
  detect: 5,
  answer: 6,
  reply: 7,
  action: 8,
  done: 9,
  paused: 0
};

export function Viewfinder({
  plate,
  analysis,
  phase,
  elapsedMs,
  reducedMotion,
  debugMode,
  caption,
  chipLabel,
  onStartDemo
}: ViewfinderProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [plate.id]);

  const step = PHASE_ORDER[phase];
  const showPhotoChip = step >= 3;
  const showScan = !reducedMotion && phase === 'analyse' && !imgError;
  const showFlash = !reducedMotion && phase === 'capture' && elapsedMs < 2360 && !imgError;
  const showPins = (step >= 5 || debugMode) && !imgError;
  const altPlate = PLATES[plate.id === 'poha-eggs' ? 'plain-poha' : 'poha-eggs'];
  const warmAltPlate = step >= 5 && !imgError;

  return (
    <div className={styles.stage} data-phase={phase}>
      {warmAltPlate && (
        <picture aria-hidden="true" className={styles.preloadHidden}>
          <source
            type="image/avif"
            srcSet={`${altPlate.thumb.replace('.webp', '.avif')} 480w, ${altPlate.photo.replace('.webp', '-768.avif')} 768w, ${altPlate.photo.replace('.webp', '-1024.avif')} 1024w, ${altPlate.photo.replace('.webp', '.avif')} 1600w`}
            sizes="(min-width: 768px) 520px, 92vw"
          />
          <source
            type="image/webp"
            srcSet={`${altPlate.thumb} 480w, ${altPlate.photo.replace('.webp', '-768.webp')} 768w, ${altPlate.photo.replace('.webp', '-1024.webp')} 1024w, ${altPlate.photo} 1600w`}
            sizes="(min-width: 768px) 520px, 92vw"
          />
          <img
            src={altPlate.photo}
            alt=""
            width={1600}
            height={2000}
            loading="eager"
            decoding="async"
          />
        </picture>
      )}
      {imgError ? (
        <div className={styles.photoFallback} role="img" aria-label={plate.alt}>
          <div>
            <p>{plate.alt}</p>
            <p>
              <strong>Estimated protein: about {analysis.totalProteinG} g</strong> (
              {analysis.rangeG[0]} to {analysis.rangeG[1]} g)
            </p>
          </div>
        </div>
      ) : (
        <picture>
          <source
            type="image/avif"
            srcSet={`${plate.thumb.replace('.webp', '.avif')} 480w, ${plate.photo.replace('.webp', '-768.avif')} 768w, ${plate.photo.replace('.webp', '-1024.avif')} 1024w, ${plate.photo.replace('.webp', '.avif')} 1600w`}
            sizes="(min-width: 768px) 520px, 92vw"
          />
          <source
            type="image/webp"
            srcSet={`${plate.thumb} 480w, ${plate.photo.replace('.webp', '-768.webp')} 768w, ${plate.photo.replace('.webp', '-1024.webp')} 1024w, ${plate.photo} 1600w`}
            sizes="(min-width: 768px) 520px, 92vw"
          />
          <img
            src={plate.photo}
            alt={plate.alt}
            width={1600}
            height={2000}
            loading="lazy"
            decoding="async"
            className={styles.photo}
            onError={() => setImgError(true)}
          />
        </picture>
      )}

      <div
        className={`${styles.brackets} ${phase === 'wake' ? styles.bracketsWake : ''} ${
          step >= 3 ? styles.bracketsTight : ''
        }`}
        aria-hidden="true"
      >
        <span className={`${styles.corner} ${styles.tl}`} />
        <span className={`${styles.corner} ${styles.tr}`} />
        <span className={`${styles.corner} ${styles.bl}`} />
        <span className={`${styles.corner} ${styles.br}`} />
      </div>

      <div
        className={`${styles.micRing} ${!reducedMotion && phase === 'wake' ? styles.micRingActive : ''}`}
        aria-hidden="true"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="9" y="2" width="6" height="11" rx="3" />
          <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" />
        </svg>
      </div>

      {showFlash && <div className={styles.flash} aria-hidden="true" />}
      {showScan && <div className={styles.scanLine} aria-hidden="true" />}

      {showPhotoChip && !imgError && (
        <div className={styles.photoChip}>
          <img src={plate.thumb} alt="" width={24} height={30} className={styles.miniThumb} />
          <span>{chipLabel}</span>
        </div>
      )}

      <DetectionPin items={analysis.items} visible={showPins} debugMode={debugMode} />

      {phase === 'idle' && (
        <button type="button" className={styles.idleCaption} onClick={onStartDemo}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
          <span>{caption}</span>
        </button>
      )}
    </div>
  );
}
