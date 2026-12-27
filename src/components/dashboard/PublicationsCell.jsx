import { useMemo } from 'react';
import { Search, X } from 'lucide-react';
import styles from './PublicationsCell.module.css';

const TYPE_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'journal', label: 'Journal' },
  { value: 'conference', label: 'Conference' },
  { value: 'report', label: 'Report' },
];

const TYPE_LABELS = {
  journal: 'Journal',
  conference: 'Conference',
  report: 'Report',
};

function renderHighlightedAuthors(authors) {
  if (!authors) return null;
  const target = 'Soomro, K.';
  const parts = authors.split(target);
  if (parts.length === 1) return authors;

  return parts.map((part, idx) => (
    <span key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span className={styles.highlightAuthor}>{target}</span>
      )}
    </span>
  ));
}

export default function PublicationsCell({
  publications = [],
  searchQuery = '',
  onSearchChange,
  selectedType = 'all',
  onTypeChange,
  selectedYear = null,
  onYearChange,
  onClearFilters,
}) {
  const normalizedType = selectedType || 'all';
  const hasSelectedYear =
    selectedYear !== null && selectedYear !== undefined && selectedYear !== '';

  const filteredPublications = useMemo(() => {
    const q = (searchQuery || '').trim().toLowerCase();

    return publications
      .filter((pub) => {
        if (normalizedType !== 'all' && pub.type !== normalizedType) {
          return false;
        }
        if (hasSelectedYear && pub.year !== Number(selectedYear)) {
          return false;
        }
        if (q) {
          const haystack = `${pub.title} ${pub.authors} ${pub.venue} ${pub.year}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (b.year !== a.year) return b.year - a.year;
        return a.id - b.id;
      });
  }, [publications, searchQuery, normalizedType, hasSelectedYear, selectedYear]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.filterRow} role="region" aria-label="Publication filters">
        <div className={styles.pillsGroup} role="group" aria-label="Filter by publication type">
          {TYPE_OPTIONS.map((opt) => {
            const isActive = normalizedType === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onTypeChange?.(opt.value)}
                className={`${styles.pillBtn} ${isActive ? styles.pillBtnActive : ''}`}
                aria-pressed={isActive}
              >
                {opt.label}
              </button>
            );
          })}

          {hasSelectedYear && (
            <button
              type="button"
              onClick={() => onYearChange?.(null)}
              className={`${styles.pillBtn} ${styles.pillBtnActive}`}
              aria-label={`Remove ${selectedYear} year filter`}
            >
              {selectedYear} ×
            </button>
          )}
        </div>

        <div className={styles.searchGroup}>
          <Search size={14} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search publications..."
            aria-label="Search publications"
            className={styles.searchInput}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange?.('')}
              className={styles.searchClearBtn}
              aria-label="Clear search"
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {filteredPublications.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>No publications match the current filter.</p>
          {onClearFilters && (
            <button
              type="button"
              onClick={() => onClearFilters()}
              className={styles.resetLink}
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <ul className={styles.list}>
          {filteredPublications.map((pub) => (
            <li key={pub.id} className={styles.row}>
              <div className={styles.yearCol}>
                <span className={styles.yearBadge}>{pub.year}</span>
              </div>

              <div className={styles.mainCol}>
                <h3 className={styles.title}>{pub.title}</h3>
                <p className={styles.authors}>{renderHighlightedAuthors(pub.authors)}</p>
                <p className={styles.venue}>{pub.venue}</p>
              </div>

              <div className={styles.metaCol}>
                <span className={styles.typeTag}>
                  {TYPE_LABELS[pub.type] || pub.type}
                </span>
                {pub.doi && (
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.paperLink}
                    aria-label={`View paper: ${pub.title}`}
                  >
                    View paper ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
