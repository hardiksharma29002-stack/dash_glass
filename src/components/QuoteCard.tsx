import styles from './QuoteCard.module.css';

export interface ResearchQuote {
  quote: string;
  who: string;
  sourceUrl: string;
  date: string;
}

interface QuoteCardProps {
  title: string;
  quotes: ResearchQuote[];
}

export function QuoteCard({ title, quotes }: QuoteCardProps) {
  if (quotes.length === 0) {
    return null;
  }

  return (
    <div className={styles.block} data-testid="research-quotes">
      <h3 className={styles.heading}>{title}</h3>
      <div className={styles.grid}>
        {quotes.map((item, idx) => (
          <figure key={`${item.who}-${idx}`} className={styles.card}>
            <blockquote className={styles.quote}>“{item.quote}”</blockquote>
            <figcaption className={styles.meta}>
              <span>{item.who}</span>
              {item.date && <span>· {item.date}</span>}
              {item.sourceUrl && (
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.source}
                >
                  Source
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
