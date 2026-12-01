import type { DemoState } from '../../hooks/useTimeline';
import { WaveformBars } from './WaveformBars';
import styles from './ReplyBubble.module.css';

interface ReplyBubbleProps {
  userLine: string;
  echoReply: string;
  phase: DemoState;
  elapsedMs: number;
  reducedMotion: boolean;
  liveAnnouncement: string;
}

function typedSlice(full: string, startMs: number, endMs: number, elapsedMs: number, instant: boolean): string {
  if (instant || elapsedMs >= endMs) return full;
  if (elapsedMs < startMs) return '';
  const ratio = Math.min(1, Math.max(0, (elapsedMs - startMs) / (endMs - startMs)));
  const count = Math.ceil(full.length * ratio);
  return full.slice(0, count);
}

export function ReplyBubble({
  userLine,
  echoReply,
  phase,
  elapsedMs,
  reducedMotion,
  liveAnnouncement
}: ReplyBubbleProps) {
  const showUser = reducedMotion || elapsedMs >= 600;
  const showEcho = reducedMotion || elapsedMs >= 5600;
  const userText = showUser
    ? typedSlice(userLine, 600, 2200, elapsedMs, reducedMotion)
    : 'Tap Play demo to ask Echo.';
  const echoText = showEcho
    ? typedSlice(echoReply, 5600, 7200, elapsedMs, reducedMotion)
    : 'Reply plays after photo check.';

  return (
    <div className={styles.stack} aria-live="polite" aria-atomic="false">
      <p className="sr-only">{liveAnnouncement}</p>

      <div className={styles.bubble}>
        <div className={styles.metaRow}>
          <span>You</span>
          <WaveformBars active={!reducedMotion && phase === 'listen'} />
        </div>
        <p className={styles.text}>{userText}</p>
      </div>

      <div className={`${styles.bubble} ${styles.bubbleEcho}`}>
        <div className={styles.metaRow}>
          <span>Echo (open-ear)</span>
          <WaveformBars active={!reducedMotion && phase === 'reply'} />
        </div>
        <p className={styles.text}>{echoText}</p>
      </div>
    </div>
  );
}
