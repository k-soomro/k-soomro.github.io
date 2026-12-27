import styles from './NewsCell.module.css';

export default function NewsCell({ news = [] }) {
  return (
    <ol className={styles.list}>
      {news.map((item) => (
        <li key={item.id} className={styles.item}>
          <time className={styles.date}>{item.date}</time>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.body}>{item.body}</p>
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              {item.linkLabel || 'Read more'} ↗
            </a>
          )}
        </li>
      ))}
    </ol>
  );
}
