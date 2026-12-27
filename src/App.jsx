import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  profile,
  bio,
  researchPillars,
  projects,
  publications,
  teaching,
  leadership,
  news,
} from './data/content';
import MarimoHeader from './components/marimo/MarimoHeader';
import NotebookCell from './components/marimo/NotebookCell';
import HeroKpiCell from './components/dashboard/HeroKpiCell';
import AnalyticsCell from './components/dashboard/AnalyticsCell';
import AboutCell from './components/dashboard/AboutCell';
import PublicationsCell from './components/dashboard/PublicationsCell';
import ProjectsCell from './components/dashboard/ProjectsCell';
import TeachingCell from './components/dashboard/TeachingCell';
import LeadershipCell from './components/dashboard/LeadershipCell';
import NewsCell from './components/dashboard/NewsCell';
import styles from './App.module.css';

const SECTIONS = [
  { id: 'overview', navLabel: 'Overview' },
  { id: 'about', navLabel: 'About' },
  { id: 'analytics', navLabel: 'Insights' },
  { id: 'publications', navLabel: 'Publications' },
  { id: 'projects', navLabel: 'Projects' },
  { id: 'teaching', navLabel: 'Teaching' },
  { id: 'leadership', navLabel: 'Service' },
  { id: 'news', navLabel: 'News' },
];

const SECTION_IDS = SECTIONS.map((s) => s.id);

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem('marimo-cv-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSectionId, setActiveSectionId] = useState(SECTION_IDS[0]);

  // Interactive dashboard filter state (cross-links charts & lists)
  const [pubSearch, setPubSearch] = useState('');
  const [pubType, setPubType] = useState('all');
  const [pubYear, setPubYear] = useState(null);
  const [projectFunder, setProjectFunder] = useState('All');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('marimo-cv-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleSelectSection = useCallback((sectionId) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleClearPubFilters = useCallback(() => {
    setPubSearch('');
    setPubType('all');
    setPubYear(null);
  }, []);

  const handleClearProjectFilters = useCallback(() => {
    setProjectFunder('All');
  }, []);

  const kpiStats = useMemo(
    () => [
      {
        label: 'Selected Publications',
        value: String(publications.length),
        caption: 'Journals, conferences & reports (2021–2026)',
        targetCellId: 'publications',
      },
      {
        label: 'Funded Projects',
        value: String(projects.length),
        caption: 'Horizon Europe, H2020, EU FP7 & UK',
        targetCellId: 'projects',
      },
      {
        label: 'Projects Supervised',
        value: '~50',
        caption: 'Undergraduate & postgraduate research',
        targetCellId: 'teaching',
      },
      {
        label: 'Leadership Roles',
        value: String(leadership.length),
        caption: 'NeurIPS Area Chair, EPSRC & FHEA',
        targetCellId: 'leadership',
      },
    ],
    []
  );

  return (
    <div className={styles.shell}>
      <MarimoHeader
        sections={SECTIONS}
        activeSectionId={activeSectionId}
        onSelectSection={handleSelectSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className={styles.canvas}>
        <div className={styles.column}>
          <NotebookCell id="overview" isHero>
            <HeroKpiCell
              profile={profile}
              stats={kpiStats}
              onNavigateCell={handleSelectSection}
            />
          </NotebookCell>

          <NotebookCell id="about" label="About">
            <AboutCell bio={bio} />
          </NotebookCell>

          <NotebookCell
            id="analytics"
            label="Research Overview"
            subtitle="Interactive summary of publications, funding programmes, and areas of expertise"
          >
            <AnalyticsCell
              publications={publications}
              projects={projects}
              researchPillars={researchPillars}
              selectedYear={pubYear}
              onSelectYear={setPubYear}
              selectedFunder={projectFunder}
              onSelectFunder={setProjectFunder}
            />
          </NotebookCell>

          <NotebookCell id="publications" label="Selected Publications">
            <PublicationsCell
              publications={publications}
              searchQuery={pubSearch}
              onSearchChange={setPubSearch}
              selectedType={pubType}
              onTypeChange={setPubType}
              selectedYear={pubYear}
              onYearChange={setPubYear}
              onClearFilters={handleClearPubFilters}
            />
          </NotebookCell>

          <NotebookCell id="projects" label="Funded Research Projects">
            <ProjectsCell
              projects={projects}
              selectedFunder={projectFunder}
              onFunderChange={setProjectFunder}
              onClearFilters={handleClearProjectFilters}
            />
          </NotebookCell>

          <NotebookCell id="teaching" label="Teaching & Supervision">
            <TeachingCell teaching={teaching} />
          </NotebookCell>

          <NotebookCell id="leadership" label="Leadership & Public Service">
            <LeadershipCell leadership={leadership} />
          </NotebookCell>

          <NotebookCell id="news" label="News & Media">
            <NewsCell news={news} />
          </NotebookCell>

          <footer className={styles.footer}>
            <span>
              {profile.name} · {profile.department} · {profile.university}
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}
