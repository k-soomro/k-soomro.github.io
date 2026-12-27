import { ArrowUpRight } from 'lucide-react';
import styles from './HeroKpiCell.module.css';

const LINK_ITEMS = [
  { key: 'scholar', label: 'Google Scholar' },
  { key: 'orcid', label: 'ORCID' },
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'uweProfile', label: 'UWE Profile' },
];

export default function HeroKpiCell({ profile, stats = [], onNavigateCell }) {
  const {
    name = '',
    title = '',
    department = '',
    university = '',
    bioExcerpt = '',
    credentials = [],
    links = {},
  } = profile || {};

  const externalLinks = LINK_ITEMS.filter((item) => Boolean(links?.[item.key]));
  const visibleStats = stats.slice(0, 4);

  return (
    <div className={styles.wrapper}>
      <div className={styles.topRow}>
        <div className={styles.identityBlock}>
          <h1 className={styles.name}>{name}</h1>
          {title && <p className={styles.title}>{title}</p>}
          {(department || university) && (
            <p className={styles.affiliation}>
              {department}
              {department && university ? ' · ' : ''}
              {university}
            </p>
          )}
          {bioExcerpt && <p className={styles.bioExcerpt}>{bioExcerpt}</p>}

          {credentials.length > 0 && (
            <div className={styles.credentials} aria-label="Academic credentials">
              {credentials.map((cred) => (
                <span key={cred} className={styles.credentialPill}>
                  {cred}
                </span>
              ))}
            </div>
          )}
        </div>

        {externalLinks.length > 0 && (
          <nav className={styles.linksRow} aria-label="Academic profiles">
            {externalLinks.map(({ key, label }) => (
              <a
                key={key}
                href={links[key]}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkButton}
              >
                <span>{label}</span>
                <ArrowUpRight size={14} aria-hidden="true" className={styles.linkArrow} />
              </a>
            ))}
          </nav>
        )}
      </div>

      {visibleStats.length > 0 && (
        <>
          <hr className={styles.divider} />
          <div className={styles.kpiGrid} aria-label="At-a-glance metrics">
            {visibleStats.map((stat) => (
              <button
                key={stat.label}
                type="button"
                className={styles.statCard}
                onClick={() => onNavigateCell?.(stat.targetCellId)}
              >
                <span className={styles.statTopRow}>
                  <span className={styles.statLabel}>{stat.label}</span>
                  <ArrowUpRight size={14} className={styles.statNavIcon} aria-hidden="true" />
                </span>
                <span className={styles.statValue}>{stat.value}</span>
                {stat.caption && <span className={styles.statCaption}>{stat.caption}</span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
