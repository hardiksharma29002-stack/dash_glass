import { useState } from 'react';
import { COPY } from '../data/copy';
import styles from './DayBeat.module.css';

export function DayBeat() {
  const [selectedTime, setSelectedTime] = useState<string>(COPY.day.beats[0].time);

  return (
    <section id="day" className="section" aria-labelledby="day-heading">
      <div className={`container ${styles.sectionInner}`}>
        <div className={styles.headerRow}>
          <h2 id="day-heading">{COPY.day.h2}</h2>
          <p className={styles.hint}>Tap any moment to inspect what Echo saves to your phone.</p>
        </div>

        <ol className={styles.timeline}>
          {COPY.day.beats.map((beat) => {
            const isSelected = selectedTime === beat.time;
            return (
              <li key={beat.time} className={styles.beat}>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.time}>{beat.time}</span>
                <h3 className={styles.title}>{beat.title}</h3>

                <button
                  type="button"
                  aria-pressed={isSelected}
                  className={`${styles.notifBtn} ${isSelected ? styles.notifBtnActive : ''}`}
                  onClick={() => setSelectedTime(beat.time)}
                >
                  <div className={styles.notifHeader}>
                    <span>Echo Companion</span>
                    <span>{beat.time}</span>
                  </div>
                  <p className={styles.notifUser}>{beat.userText}</p>
                  <p className={styles.notifEcho}>{beat.echoText}</p>
                  {isSelected && <p className={styles.phoneState}>{beat.phoneStatus}</p>}
                </button>

                <p className={styles.outcome}>{beat.outcome}</p>

                {'linkHref' in beat && beat.linkHref && (
                  <a href={beat.linkHref} className={styles.demoLink}>
                    {beat.linkLabel}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
