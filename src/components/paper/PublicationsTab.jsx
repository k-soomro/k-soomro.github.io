import { useMemo } from 'react';
import { publications } from '../../data/content';

const TYPES = [
  { id: 'all', label: 'All' },
  { id: 'journal', label: 'Journal' },
  { id: 'conference', label: 'Conference' },
  { id: 'report', label: 'Report' },
];

const TYPE_COLORS = {
  journal: 'var(--viz-1)',
  conference: 'var(--viz-2)',
  report: 'var(--viz-3)',
};

function highlightAuthor(authors) {
  const target = 'Soomro, K.';
  const parts = String(authors).split(target);
  if (parts.length === 1) return authors;

  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && <strong>{target}</strong>}
    </span>
  ));
}

export default function PublicationsTab({
  pubType = 'all',
  onChangePubType,
  pubYear = null,
  onClearPubYear,
  pubQuery = '',
  onChangePubQuery,
}) {
  const filtered = useMemo(() => {
    const query = pubQuery.trim().toLowerCase();
    return publications.filter((p) => {
      if (pubType !== 'all' && p.type !== pubType) return false;
      if (pubYear !== null && p.year !== pubYear) return false;
      if (query) {
        const hay = `${p.title} ${p.authors} ${p.venue} ${p.year}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [pubType, pubYear, pubQuery]);

  const countForType = (typeId) =>
    publications.filter((p) => {
      if (pubYear !== null && p.year !== pubYear) return false;
      if (typeId !== 'all' && p.type !== typeId) return false;
      return true;
    }).length;

  return (
    <div className="paper-card">
      <div className="card-header">
        <h2 className="card-title">Selected Publications</h2>
        <span className="card-meta">
          Showing {filtered.length} of {publications.length}
        </span>
      </div>

      <div className="toolbar">
        <div className="filter-pills">
          {TYPES.map((t) => (
            <button
              key={t.id}
              className="filter-pill"
              type="button"
              data-pub-type={t.id}
              aria-pressed={pubType === t.id}
              onClick={() => onChangePubType?.(t.id)}
            >
              <span>{t.label}</span>
              <span className="filter-count">{countForType(t.id)}</span>
            </button>
          ))}

          {pubYear !== null && (
            <button
              className="year-clear-pill"
              type="button"
              id="clear-pub-year"
              title="Clear year filter"
              onClick={() => onClearPubYear?.()}
            >
              Year: {pubYear} &times;
            </button>
          )}
        </div>

        <input
          className="search-input"
          id="pub-search"
          type="search"
          placeholder="Search title, author, venue..."
          value={pubQuery}
          onChange={(e) => onChangePubQuery?.(e.target.value)}
          aria-label="Search publications"
        />
      </div>

      <div className="pub-list">
        {filtered.length > 0 ? (
          filtered.map((p) => {
            const dotColor = TYPE_COLORS[p.type] || 'var(--viz-1)';
            const isDoi = p.doi.includes('doi.org');
            const linkText = isDoi ? 'DOI ↗' : 'Repository ↗';
            return (
              <article key={p.id} className="pub-row">
                <div className="pub-year-col">
                  <span className="pub-year">{p.year}</span>
                </div>
                <div className="pub-body">
                  <h3 className="pub-title">{p.title}</h3>
                  <div className="pub-authors">{highlightAuthor(p.authors)}</div>
                  <div className="pub-footer">
                    <span className="type-badge">
                      <span className="type-dot" style={{ backgroundColor: dotColor }} />
                      {p.type}
                    </span>
                    <span className="pub-venue">{p.venue}</span>
                    <a
                      className="doi-link"
                      href={p.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {linkText}
                    </a>
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="empty-state">No publications match the current filter.</div>
        )}
      </div>
    </div>
  );
}
