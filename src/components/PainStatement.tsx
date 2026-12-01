import { COPY } from '../data/copy';
import { QuoteCard, type ResearchQuote } from './QuoteCard';
import researchData from '../data/research.json';
import styles from './PainStatement.module.css';

const quotes = (researchData as ResearchQuote[]).filter(
  (entry) => Boolean(entry.quote?.trim()) && Boolean(entry.who?.trim())
);

export function PainStatement() {
  return (
    <section id="problem" className="section" aria-labelledby="problem-heading">
      <div className={`container ${styles.problemSection}`}>
        <div className={`${styles.intro} measure`}>
          <h2 id="problem-heading">{COPY.problem.h2}</h2>
          <p className={styles.lead}>{COPY.problem.audienceLead}</p>
        </div>

        <ul className={styles.statements}>
          {COPY.problem.statements.map((statement) => (
            <li key={statement} className={styles.item}>
              {statement}
            </li>
          ))}
        </ul>

        {quotes.length > 0 && <QuoteCard title={COPY.problem.quotesTitle} quotes={quotes} />}

        <p className={styles.stat}>
          {COPY.problem.statLine}{' '}
          <a
            href={COPY.problem.statSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.statLink}
          >
            Source: {COPY.problem.statSourceLabel}
          </a>
        </p>
      </div>
    </section>
  );
}
