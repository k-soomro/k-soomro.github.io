import { useMemo } from 'react';
import { projects } from '../../data/content';

const FUNDERS = [
  'All',
  'EU FP7',
  'Horizon 2020',
  'Horizon Europe',
  'British Council',
  'Innovate UK',
];

const FUNDER_COLORS = {
  'Horizon Europe': 'var(--viz-1)',
  'Horizon 2020': 'var(--viz-2)',
  'EU FP7': 'var(--viz-3)',
  'Innovate UK': 'var(--viz-4)',
  'British Council': 'var(--viz-5)',
};

export default function ProjectsTab({ projectFunder = 'All', onChangeProjectFunder }) {
  const filtered = useMemo(
    () =>
      projectFunder === 'All'
        ? projects
        : projects.filter((p) => p.funder === projectFunder),
    [projectFunder],
  );

  return (
    <div className="paper-card">
      <div className="card-header">
        <h2 className="card-title">Funded Research &amp; Knowledge Transfer Projects</h2>
        <span className="card-meta">
          Showing {filtered.length} of {projects.length}
        </span>
      </div>

      <div className="toolbar">
        <div className="filter-pills">
          {FUNDERS.map((f) => {
            const count =
              f === 'All'
                ? projects.length
                : projects.filter((p) => p.funder === f).length;
            return (
              <button
                key={f}
                className="filter-pill"
                type="button"
                data-funder={f}
                aria-pressed={projectFunder === f}
                onClick={() => onChangeProjectFunder?.(f)}
              >
                <span>{f}</span>
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="projects-grid">
        {filtered.map((p) => {
          const dotColor = FUNDER_COLORS[p.funder] || 'var(--viz-1)';
          return (
            <article key={p.id} className="project-item">
              <div className="project-meta">
                <span className="funder-tag">
                  <span className="type-dot" style={{ backgroundColor: dotColor }} />
                  {p.funder}
                </span>
                <span className="project-role">{p.role}</span>
              </div>
              <h3 className="project-name">{p.name}</h3>
              <p className="project-desc">{p.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
