import { COPY } from '../../data/copy';
import type { DemoState } from '../../hooks/useTimeline';
import styles from './Controls.module.css';

interface ControlsProps {
  status: DemoState;
  isRunning: boolean;
  reducedMotion: boolean;
  canSpeak: boolean;
  isSpeaking: boolean;
  activePlateId: 'poha-eggs' | 'plain-poha';
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onReplay: () => void;
  onListen: () => void;
  onTogglePlate: () => void;
  onPrefetchAltPlate?: () => void;
}

export function Controls({
  status,
  isRunning,
  reducedMotion,
  canSpeak,
  isSpeaking,
  activePlateId,
  onPlay,
  onPause,
  onResume,
  onReplay,
  onListen,
  onTogglePlate,
  onPrefetchAltPlate
}: ControlsProps) {
  let primaryLabel: string = COPY.demo.controls.play;
  let primaryHandler = onPlay;

  if (reducedMotion) {
    primaryLabel = COPY.demo.controls.play;
    primaryHandler = onReplay;
  } else if (isRunning) {
    primaryLabel = COPY.demo.controls.pause;
    primaryHandler = onPause;
  } else if (status === 'paused') {
    primaryLabel = COPY.demo.controls.resume;
    primaryHandler = onResume;
  } else if (status === 'done') {
    primaryLabel = COPY.demo.controls.replay;
    primaryHandler = onReplay;
  }

  return (
    <div className={styles.row}>
      <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={primaryHandler}>
        {primaryLabel}
      </button>

      {!reducedMotion && status !== 'idle' && status !== 'done' && (
        <button type="button" className={styles.btn} onClick={onReplay}>
          {COPY.demo.controls.replay}
        </button>
      )}

      {canSpeak && (
        <button type="button" className={styles.btn} onClick={onListen} aria-pressed={isSpeaking}>
          {isSpeaking ? COPY.demo.controls.stopAudio : COPY.demo.controls.listen}
        </button>
      )}

      <button
        type="button"
        className={styles.btn}
        onClick={onTogglePlate}
        onMouseEnter={onPrefetchAltPlate}
        onFocus={onPrefetchAltPlate}
      >
        {activePlateId === 'poha-eggs'
          ? COPY.demo.controls.switchToLow
          : COPY.demo.controls.switchToMain}
      </button>
    </div>
  );
}
