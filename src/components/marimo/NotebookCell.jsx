import styles from './NotebookCell.module.css';

export default function NotebookCell({
  id,
  label,
  subtitle,
  action,
  isHero = false,
  children,
}) {
  const showHeader = !isHero && Boolean(label);

  return (
    <section
      id={id}
      className={`${styles.card} ${isHero ? styles.heroCard : ''}`}
    >
      {showHeader && (
        <header className={styles.sectionHeader}>
          <div className={styles.headerLeft}>
            <div className={styles.titleRow}>
              <span className={styles.accentBar} aria-hidden="true" />
              <h2 className={styles.title}>{label}</h2>
            </div>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>

          {action && <div className={styles.headerAction}>{action}</div>}
        </header>
      )}

      <div className={styles.body}>{children}</div>
    </section>
  );
}
