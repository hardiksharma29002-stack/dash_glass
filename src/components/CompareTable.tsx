import { COPY } from '../data/copy';
import styles from './CompareTable.module.css';

export function CompareTable() {
  return (
    <div className={styles.wrap}>
      <h2 id="compare-heading">{COPY.compare.h2}</h2>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">{COPY.compare.echoName}</th>
              <th scope="col">{COPY.compare.competitorName}</th>
            </tr>
          </thead>
          <tbody>
            {COPY.compare.rows.map((row) => (
              <tr key={row.criterion}>
                <th scope="row" className={styles.rowHead}>
                  {row.criterion}
                </th>
                <td className={styles.echoCell}>{row.echoValue}</td>
                <td>{row.competitorValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className={styles.note}>{COPY.compare.note}</p>
    </div>
  );
}
