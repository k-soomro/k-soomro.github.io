import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import styles from './AnalyticsCell.module.css';

const BASE_YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

const VENUE_SERIES = [
  { key: 'journal', label: 'Journal', color: 'var(--viz-1)' },
  { key: 'conference', label: 'Conference', color: 'var(--viz-2)' },
  { key: 'report', label: 'Report', color: 'var(--viz-3)' },
];

const FUNDER_TIE_ORDER = [
  'EU FP7',
  'Horizon 2020',
  'Horizon Europe',
  'British Council',
  'Innovate UK',
];

function handleKeyActivate(event, callback) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    callback();
  }
}

export default function AnalyticsCell({
  publications = [],
  projects = [],
  researchPillars = [],
  selectedYear = null,
  onSelectYear,
  selectedFunder = 'All',
  onSelectFunder,
}) {
  const [hoveredYear, setHoveredYear] = useState(null);
  const [hoveredFunder, setHoveredFunder] = useState(null);

  const yearData = useMemo(() => {
    const yearSet = new Set(BASE_YEARS);
    publications.forEach((pub) => {
      if (typeof pub.year === 'number') {
        yearSet.add(pub.year);
      }
    });
    const years = Array.from(yearSet).sort((a, b) => a - b);

    return years.map((year) => {
      const counts = { journal: 0, conference: 0, report: 0 };
      publications.forEach((pub) => {
        if (pub.year === year && counts[pub.type] !== undefined) {
          counts[pub.type] += 1;
        }
      });
      const total = counts.journal + counts.conference + counts.report;
      return { year, ...counts, total };
    });
  }, [publications]);

  const funderData = useMemo(() => {
    const countsMap = new Map();
    projects.forEach((proj) => {
      if (!proj.funder) return;
      countsMap.set(proj.funder, (countsMap.get(proj.funder) || 0) + 1);
    });

    return Array.from(countsMap.entries())
      .map(([funder, count]) => ({ funder, count }))
      .sort((a, b) => {
        if (b.count !== a.count) return b.count - a.count;
        const idxA = FUNDER_TIE_ORDER.indexOf(a.funder);
        const idxB = FUNDER_TIE_ORDER.indexOf(b.funder);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.funder.localeCompare(b.funder);
      });
  }, [projects]);

  const maxPubPerYear = useMemo(
    () => Math.max(3, ...yearData.map((d) => d.total)),
    [yearData],
  );

  const maxProjectsPerFunder = useMemo(
    () => Math.max(3, ...funderData.map((d) => d.count)),
    [funderData],
  );

  // Chart 1 SVG Geometry
  const c1 = { width: 460, height: 212, left: 28, right: 446, top: 22, bottom: 176 };
  const c1PlotW = c1.right - c1.left;
  const c1PlotH = c1.bottom - c1.top;
  const yTicks1 = Array.from({ length: maxPubPerYear + 1 }, (_, i) => i);
  const colStep1 = c1PlotW / Math.max(1, yearData.length);
  const barWidth1 = Math.min(36, colStep1 * 0.54);

  // Chart 2 SVG Geometry
  const c2 = { width: 460, height: 212, left: 120, right: 430, top: 14, bottom: 176 };
  const c2PlotW = c2.right - c2.left;
  const c2PlotH = c2.bottom - c2.top;
  const xTicks2 = Array.from({ length: maxProjectsPerFunder + 1 }, (_, i) => i);
  const rowStep2 = c2PlotH / Math.max(1, funderData.length);
  const barHeight2 = Math.min(20, rowStep2 * 0.58);

  const isFunderFiltered = Boolean(selectedFunder && selectedFunder !== 'All');

  return (
    <div className={styles.wrapper}>
      <div className={styles.chartsGrid}>
        {/* Chart 1: Publications by Year (2021–2026) */}
        <section className={styles.chartCard} aria-labelledby="pub-chart-title">
          <div className={styles.chartHeader}>
            <div className={styles.chartTitleGroup}>
              <h3 id="pub-chart-title" className={styles.chartTitle}>
                Publications by Year (2021–2026)
              </h3>
              <p className={styles.chartSubtitle}>Click a bar to filter the publications list</p>
            </div>

            {selectedYear != null && (
              <button
                type="button"
                className={styles.filterPill}
                onClick={() => onSelectYear?.(null)}
                title="Clear year filter"
              >
                <span>Showing {selectedYear}</span>
                <X size={12} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className={styles.legendRow} aria-label="Publication type legend">
            {VENUE_SERIES.map((series) => (
              <span key={series.key} className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ backgroundColor: series.color }}
                  aria-hidden="true"
                />
                <span>{series.label}</span>
              </span>
            ))}
          </div>

          <svg
            viewBox={`0 0 ${c1.width} ${c1.height}`}
            className={styles.svgChart}
            role="img"
            aria-label="Stacked bar chart of publications from 2021 to 2026"
          >
            {yTicks1.map((tick) => {
              const y = c1.bottom - (tick / maxPubPerYear) * c1PlotH;
              return (
                <g key={tick}>
                  <line
                    x1={c1.left}
                    x2={c1.right}
                    y1={y}
                    y2={y}
                    className={tick === 0 ? styles.axisLine : styles.gridLine}
                  />
                  <text x={c1.left - 8} y={y + 3.5} textAnchor="end" className={styles.axisTick}>
                    {tick}
                  </text>
                </g>
              );
            })}

            {yearData.map((d, idx) => {
              const centerX = c1.left + idx * colStep1 + colStep1 / 2;
              const barX = centerX - barWidth1 / 2;
              const isSelected = selectedYear === d.year;
              const isDimmed = selectedYear != null && !isSelected;
              const isHovered = hoveredYear === d.year;

              let currentY = c1.bottom;
              const nonZeroSeries = VENUE_SERIES.filter((s) => d[s.key] > 0);
              const gapPx = nonZeroSeries.length > 1 ? 1.5 : 0;

              const segments = nonZeroSeries.map((series, segIdx) => {
                const rawH = (d[series.key] / maxPubPerYear) * c1PlotH;
                const segH = Math.max(4, rawH - (segIdx > 0 ? gapPx : 0));
                const segY = currentY - segH - (segIdx > 0 ? gapPx : 0);
                currentY = segY;
                return {
                  ...series,
                  count: d[series.key],
                  y: segY,
                  height: segH,
                };
              });

              const tooltipText = `${d.year}: ${d.total} publication${d.total === 1 ? '' : 's'} (${d.journal} Journal, ${d.conference} Conference, ${d.report} Report)`;

              return (
                <g
                  key={d.year}
                  role="button"
                  tabIndex={0}
                  aria-label={`${tooltipText}. Click to filter by ${d.year}.`}
                  aria-pressed={isSelected}
                  className={`${styles.barGroup} ${isDimmed ? styles.dimmed : ''}`}
                  onClick={() => onSelectYear?.(isSelected ? null : d.year)}
                  onKeyDown={(e) =>
                    handleKeyActivate(e, () => onSelectYear?.(isSelected ? null : d.year))
                  }
                  onMouseEnter={() => setHoveredYear(d.year)}
                  onMouseLeave={() => setHoveredYear(null)}
                >
                  <title>{tooltipText}</title>

                  <rect
                    x={barX - 6}
                    y={c1.top - 4}
                    width={barWidth1 + 12}
                    height={c1PlotH + 8}
                    rx={6}
                    className={`${styles.columnHighlight} ${
                      isSelected
                        ? styles.columnSelected
                        : isHovered
                          ? styles.columnHovered
                          : ''
                    }`}
                  />

                  {segments.map((seg) => (
                    <rect
                      key={seg.key}
                      x={barX}
                      y={seg.y}
                      width={barWidth1}
                      height={seg.height}
                      rx={3}
                      fill={seg.color}
                      className={styles.barSegment}
                    />
                  ))}

                  {d.total > 0 && (
                    <text
                      x={centerX}
                      y={currentY - 6}
                      textAnchor="middle"
                      className={styles.barValueLabel}
                    >
                      {d.total}
                    </text>
                  )}

                  <text
                    x={centerX}
                    y={c1.bottom + 18}
                    textAnchor="middle"
                    className={`${styles.axisYear} ${isSelected ? styles.axisLabelActive : ''}`}
                  >
                    {d.year}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>

        {/* Chart 2: Funded Research by Programme */}
        <section className={styles.chartCard} aria-labelledby="funder-chart-title">
          <div className={styles.chartHeader}>
            <div className={styles.chartTitleGroup}>
              <h3 id="funder-chart-title" className={styles.chartTitle}>
                Funded Research by Programme
              </h3>
              <p className={styles.chartSubtitle}>Click a programme to filter projects</p>
            </div>

            {isFunderFiltered && (
              <button
                type="button"
                className={styles.filterPill}
                onClick={() => onSelectFunder?.('All')}
                title="Clear programme filter"
              >
                <span>Showing {selectedFunder}</span>
                <X size={12} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className={styles.legendRow}>
            <span className={styles.programmeSummary}>
              {projects.length} funded projects across {funderData.length} programmes
            </span>
          </div>

          <svg
            viewBox={`0 0 ${c2.width} ${c2.height}`}
            className={styles.svgChart}
            role="img"
            aria-label="Horizontal bar chart of funded projects by programme"
          >
            {xTicks2.map((tick) => {
              const x = c2.left + (tick / maxProjectsPerFunder) * c2PlotW;
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    x2={x}
                    y1={c2.top}
                    y2={c2.bottom}
                    className={tick === 0 ? styles.axisLine : styles.gridLine}
                  />
                  <text
                    x={x}
                    y={c2.bottom + 18}
                    textAnchor="middle"
                    className={styles.axisTick}
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {funderData.map((d, idx) => {
              const centerY = c2.top + idx * rowStep2 + rowStep2 / 2;
              const barY = centerY - barHeight2 / 2;
              const barW = Math.max(8, (d.count / maxProjectsPerFunder) * c2PlotW);
              const isSelected = selectedFunder === d.funder;
              const isDimmed = isFunderFiltered && !isSelected;
              const isHovered = hoveredFunder === d.funder;
              const tooltipText = `${d.funder}: ${d.count} project${d.count === 1 ? '' : 's'}`;

              return (
                <g
                  key={d.funder}
                  role="button"
                  tabIndex={0}
                  aria-label={`${tooltipText}. Click to filter by ${d.funder}.`}
                  aria-pressed={isSelected}
                  className={`${styles.barGroup} ${isDimmed ? styles.dimmed : ''}`}
                  onClick={() => onSelectFunder?.(isSelected ? 'All' : d.funder)}
                  onKeyDown={(e) =>
                    handleKeyActivate(e, () => onSelectFunder?.(isSelected ? 'All' : d.funder))
                  }
                  onMouseEnter={() => setHoveredFunder(d.funder)}
                  onMouseLeave={() => setHoveredFunder(null)}
                >
                  <title>{tooltipText}</title>

                  <rect
                    x={2}
                    y={barY - 4}
                    width={c2.width - 6}
                    height={barHeight2 + 8}
                    rx={6}
                    className={`${styles.columnHighlight} ${
                      isSelected
                        ? styles.columnSelected
                        : isHovered
                          ? styles.columnHovered
                          : ''
                    }`}
                  />

                  <text
                    x={c2.left - 10}
                    y={centerY + 4}
                    textAnchor="end"
                    className={`${styles.yCategoryLabel} ${
                      isSelected ? styles.axisLabelActive : ''
                    }`}
                  >
                    {d.funder}
                  </text>

                  <rect
                    x={c2.left}
                    y={barY}
                    width={barW}
                    height={barHeight2}
                    rx={4}
                    fill={isSelected ? 'var(--viz-1)' : 'var(--purple-accent)'}
                    className={styles.horizBar}
                  />

                  <text
                    x={c2.left + barW + 8}
                    y={centerY + 4}
                    textAnchor="start"
                    className={styles.barValueLabel}
                  >
                    {d.count}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>
      </div>

      {/* Areas of Expertise */}
      {researchPillars.length > 0 && (
        <section className={styles.expertiseSection} aria-labelledby="expertise-heading">
          <h3 id="expertise-heading" className={styles.expertiseHeading}>
            Areas of Expertise
          </h3>

          <div className={styles.pillarsGrid}>
            {researchPillars.map((pillar) => {
              const topics = pillar.topics || [];
              return (
                <div key={pillar.id} className={styles.pillarColumn}>
                  <h4 className={styles.pillarHeading}>{pillar.label}</h4>
                  <div className={styles.topicsList}>
                    {topics.map((topic) => (
                      <span key={topic} className={styles.topicTag}>
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
