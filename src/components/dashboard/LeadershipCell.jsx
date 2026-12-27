import styles from './LeadershipCell.module.css';

export default function LeadershipCell({ leadership = [] }) {
  return (
    <ul className={styles.list}>
      {leadership.map((item) => (
        <li key={item.id} className={styles.row}>
          <div className={styles.main}>
            <div className={styles.heading}>
              <span className={styles.role}>{item.role}</span>
              <span className={styles.sep} aria-hidden="true">·</span>
              <span className={styles.org}>{item.org}</span>
            </div>
            {item.detail && <p className={styles.detail}>{item.detail}</p>}
          </div>

          {item.link && (
            <div className={styles.action}>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                {item.linkLabel || 'View'} ↗
              </a>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
