import { news } from '../../data/content';

export default function NewsTab() {
  return (
    <div className="paper-card">
      <div className="card-header">
        <h2 className="card-title">News &amp; Media</h2>
        <span className="card-meta">2026 · {news.length} items</span>
      </div>

      <div className="news-list">
        {news.map((item) => (
          <article key={item.id} className="news-item">
            <div className="news-date">{item.date}</div>
            <div>
              <h3 className="news-title">{item.title}</h3>
              <p className="news-body">{item.body}</p>
              {item.link && (
                <a
                  className="inline-link"
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.linkLabel || 'Read more'} ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
