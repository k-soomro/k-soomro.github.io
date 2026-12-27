import { useMemo } from 'react';
import styles from './ProjectsCell.module.css';

export default function ProjectsCell({
  projects = [],
  selectedFunder = 'All',
  onFunderChange,
  onClearFilters,
}) {
  const uniqueFunders = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const p of projects) {
      if (p.funder && !seen.has(p.funder)) {
        seen.add(p.funder);
        list.push(p.funder);
      }
    }
    return list;
  }, [projects]);

  const activeFunder =
    !selectedFunder || selectedFunder.toLowerCase() === 'all' ? 'All' : selectedFunder;

  const filteredProjects = useMemo(() => {
    if (activeFunder === 'All') return projects;
    return projects.filter((p) => p.funder === activeFunder);
  }, [projects, activeFunder]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.pillBar} role="group" aria-label="Filter projects by funder">
        <button
          type="button"
          onClick={() => onFunderChange?.('All')}
          className={`${styles.pillBtn} ${activeFunder === 'All' ? styles.pillBtnActive : ''}`}
          aria-pressed={activeFunder === 'All'}
        >
          All
        </button>

        {uniqueFunders.map((funder) => {
          const isActive = activeFunder === funder;
          return (
            <button
              key={funder}
              type="button"
              onClick={() => onFunderChange?.(isActive ? 'All' : funder)}
              className={`${styles.pillBtn} ${isActive ? styles.pillBtnActive : ''}`}
              aria-pressed={isActive}
            >
              {funder}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>No projects match the selected funder.</p>
          {onClearFilters && (
            <button
              type="button"
              onClick={() => onClearFilters()}
              className={styles.resetLink}
            >
              Show all projects
            </button>
          )}
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
            <article key={project.id} className={styles.card}>
              <h3 className={styles.projectName}>{project.name}</h3>
              <p className={styles.subtitle}>
                {project.funder} · {project.role}
              </p>
              <p className={styles.description}>{project.description}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
