import { useMemo, useState } from 'react';
import {
  bio,
  profile,
  projects,
  publications,
  researchPillars,
} from '../../data/content';

const OVERVIEW_SUMMARY =
  'Interdisciplinary researcher at UWE Bristol working at the intersection of computing, urban science, and civic governance. His research draws on generative AI, large language models, digital twins, and knowledge engineering to support smart cities, participatory urban governance, and evidence-informed public decision-making.';

const INLINE_TOKEN_RE = /(\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g;
const LINK_RE = /^\[([^\]]+)\]\(([^)]+)\)$/;

function renderInlineBio(text) {
  return text.split(INLINE_TOKEN_RE).map((part, idx) => {
    if (!part) return null;

    const linkMatch = part.match(LINK_RE);
    if (linkMatch) {
      const [, label, url] = linkMatch;
      if (/^https?:\/\//i.test(url)) {
        return (
          <a key={`link-${idx}`} href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      }
      return label;
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={`em-${idx}`}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const CHART_W = 400;
const CHART_H = 196;
const PAD_LEFT = 20;
const PAD_RIGHT = 20;
const PAD_TOP = 28;
const BASELINE_Y = 158;
const CHART_HEIGHT = BASELINE_Y - PAD_TOP;

export default function OverviewTab({ onSelectPubYear }) {
  const [bioOpen, setBioOpen] = useState(false);

  const profileLinks = useMemo(
    () =>
      [
        { label: 'Google Scholar', url: profile.links?.scholar },
        { label: 'ORCID', url: profile.links?.orcid },
        { label: 'LinkedIn', url: profile.links?.linkedin },
        { label: 'UWE Profile', url: profile.links?.uweProfile },
      ].filter((l) => Boolean(l.url)),
    [],
  );

  const bioParagraphs = useMemo(
    () =>
      bio
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean),
    [],
  );

  const totalTopics = useMemo(
    () => researchPillars.reduce((acc, p) => acc + p.topics.length, 0),
    [],
  );

  const maxTopics = useMemo(
    () => Math.max(...researchPillars.map((p) => p.topics.length), 1),
    [],
  );

  const yearCounts = useMemo(
    () =>
      YEARS.map((yr) => ({
        year: yr,
        count: publications.filter((p) => p.year === yr).length,
      })),
    [],
  );

  const maxCount = useMemo(
    () => Math.max(...yearCounts.map((d) => d.count), 1),
    [yearCounts],
  );

  const step = (CHART_W - PAD_LEFT - PAD_RIGHT) / yearCounts.length;

  return (
    <>
      <article className="paper-card hero-card">
        <div className="hero-top">
          <div className="hero-eyebrow">
            {profile.department} · {profile.university} · {profile.credentials.join(' · ')}
          </div>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-bio">{OVERVIEW_SUMMARY}</p>

          <div className="hero-links">
            {profileLinks.map((l) => (
              <a
                key={l.label}
                className="link-pill"
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.label} ↗
              </a>
            ))}
            <button
              className="bio-toggle-btn"
              id="bio-toggle"
              type="button"
              aria-expanded={bioOpen}
              aria-controls="full-bio-drawer"
              onClick={() => setBioOpen((prev) => !prev)}
            >
              {bioOpen ? 'Hide full biography ↑' : 'Read full biography ↓'}
            </button>
          </div>

          <div className="full-bio-drawer" id="full-bio-drawer" hidden={!bioOpen}>
            {bioParagraphs.map((para, idx) => (
              <p key={idx}>{renderInlineBio(para)}</p>
            ))}
          </div>
        </div>

        <div className="stat-row">
          <div className="stat-item" style={{ '--stat-accent': 'var(--viz-1)' }}>
            <span className="stat-value">{publications.length}</span>
            <span className="stat-label">Selected Publications</span>
            <span className="stat-sub">2021–2026</span>
          </div>
          <div className="stat-item" style={{ '--stat-accent': 'var(--viz-2)' }}>
            <span className="stat-value">{projects.length}</span>
            <span className="stat-label">Funded Projects</span>
            <span className="stat-sub">EU · UK</span>
          </div>
          <div className="stat-item" style={{ '--stat-accent': 'var(--viz-4)' }}>
            <span className="stat-value">{totalTopics}</span>
            <span className="stat-label">Research Topics</span>
            <span className="stat-sub">{researchPillars.length} Pillars</span>
          </div>
        </div>
      </article>

      <div className="two-col">
        <article className="paper-card">
          <div className="card-header">
            <h2 className="card-title">Selected Publications by Year</h2>
            <span className="card-meta">2021–2026 · n={publications.length}</span>
          </div>

          <div className="lollipop-wrap">
            <svg
              className="lollipop-svg"
              viewBox={`0 0 ${CHART_W} ${CHART_H}`}
              aria-label="Publications by year 2021 to 2026"
            >
              {[1, 2, 3].map((val) => {
                const y = (BASELINE_Y - (val / maxCount) * CHART_HEIGHT).toFixed(1);
                return (
                  <line
                    key={val}
                    x1={PAD_LEFT}
                    y1={y}
                    x2={CHART_W - PAD_RIGHT}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                );
              })}

              <line
                x1={PAD_LEFT}
                y1={BASELINE_Y}
                x2={CHART_W - PAD_RIGHT}
                y2={BASELINE_Y}
                stroke="var(--border-strong)"
                strokeWidth="1"
              />

              {yearCounts.map((d, i) => {
                const cx = PAD_LEFT + step * i + step / 2;
                const y = BASELINE_Y - (d.count / maxCount) * CHART_HEIGHT;
                const hitW = step - 6;
                const cxStr = cx.toFixed(1);
                const yStr = y.toFixed(1);

                return (
                  <g
                    key={d.year}
                    className="lollipop-col"
                    data-year={d.year}
                    role="button"
                    tabIndex={0}
                    aria-label={`Filter publications to ${d.year} (${d.count} publications)`}
                    onClick={() => onSelectPubYear?.(d.year)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectPubYear?.(d.year);
                      }
                    }}
                  >
                    <rect
                      className="lollipop-hit"
                      x={(cx - hitW / 2).toFixed(1)}
                      y="8"
                      width={hitW.toFixed(1)}
                      height={CHART_H - 14}
                      rx="6"
                    />
                    <line
                      className="lollipop-stem"
                      x1={cxStr}
                      y1={BASELINE_Y}
                      x2={cxStr}
                      y2={yStr}
                    />
                    <circle className="lollipop-dot" cx={cxStr} cy={yStr} r="5.5" />
                    <text className="lollipop-count" x={cxStr} y={(y - 12).toFixed(1)}>
                      {d.count}
                    </text>
                    <text className="lollipop-year" x={cxStr} y={BASELINE_Y + 20}>
                      {d.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="chart-hint">Click any year to open filtered publications.</p>
        </article>

        <article className="paper-card">
          <div className="card-header">
            <h2 className="card-title">Research Pillars</h2>
            <span className="card-meta">{totalTopics} areas</span>
          </div>

          <div className="pillars-list">
            {researchPillars.map((p) => {
              const pct = Math.round((p.topics.length / maxTopics) * 100);
              return (
                <div key={p.id} className="pillar-item">
                  <div className="pillar-head">
                    <span className="pillar-name">{p.label}</span>
                    <span className="pillar-count">{p.topics.length} topics</span>
                  </div>
                  <div className="pillar-track">
                    <div
                      className="pillar-fill"
                      style={{ width: `${pct}%`, backgroundColor: p.color }}
                    />
                  </div>
                  <div className="pillar-topics">{p.topics.join(' · ')}</div>
                </div>
              );
            })}
          </div>
        </article>
      </div>
    </>
  );
}
