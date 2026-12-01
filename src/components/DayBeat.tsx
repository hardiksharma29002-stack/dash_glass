import { COPY } from '../data/copy';
import styles from './DayBeat.module.css';

export function DayBeat() {
  return (
    <section id="day" className="section" aria-labelledby="day-heading">
      <div className={`container ${styles.sectionInner}`}>
        <h2 id="day-heading">{COPY.day.h2}</h2>

        <ol className={styles.timeline}>
          {COPY.day.beats.map((beat) => (
            <li key={beat.time} className={styles.beat}>
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.time}>{beat.time}</span>
              <h3 className={styles.title}>{beat.title}</h3>

              <div className={styles.notif}>
                <div className={styles.notifHeader}>
                  <span>Echo Companion</span>
                  <span>{beat.time}</span>
                </div>
                <p className={styles.notifUser}>{beat.userText}</p>
                <p className={styles.notifEcho}>{beat.echoText}</p>
              </div>

              <p className={styles.outcome}>{beat.outcome}</p>

              {'linkHref' in beat && beat.linkHref && (
                <a href={beat.linkHref} className={styles.demoLink}>
                  {beat.linkLabel}
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
