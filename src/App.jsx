import { useState, useEffect, useRef, useCallback } from 'react';
import { profile } from './data/content';
import TopBar from './components/paper/TopBar';
import OverviewTab from './components/paper/OverviewTab';
import PublicationsTab from './components/paper/PublicationsTab';
import ProjectsTab from './components/paper/ProjectsTab';
import TeachingServiceTab from './components/paper/TeachingServiceTab';
import NewsTab from './components/paper/NewsTab';

const THEME_STORAGE_KEY = 'minimal-paper-theme';

const REVEAL_SELECTOR =
  '.paper-card, .stat-item, .pub-row, .project-item, .service-row, .news-item';

const PANEL_CLASSES = {
  overview: 'tab-panel stack',
  publications: 'tab-panel',
  projects: 'tab-panel',
  teaching: 'tab-panel two-col',
  news: 'tab-panel',
};

function getInitialTheme() {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get('theme');
    if (urlTheme === 'dark' || urlTheme === 'light') {
      return urlTheme;
    }
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // ignore URL/storage access errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeTab, setActiveTab] = useState('overview');
  const [pubType, setPubType] = useState('all');
  const [pubYear, setPubYear] = useState(null);
  const [pubQuery, setPubQuery] = useState('');
  const [projectFunder, setProjectFunder] = useState('All');

  const panelRef = useRef(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;

    const targets = Array.from(panel.querySelectorAll(REVEAL_SELECTOR));
    if (targets.length === 0) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      targets.forEach((el) => {
        el.classList.remove('reveal-hidden');
        el.classList.add('revealed');
      });
      return undefined;
    }

    let visibleIndex = 0;
    const deferred = [];

    targets.forEach((el) => {
      el.classList.remove('revealed', 'reveal-hidden');
      void el.offsetWidth;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const delay = Math.min(visibleIndex * 45, 360);
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.classList.add('revealed');
        visibleIndex += 1;
      } else {
        el.classList.add('reveal-hidden');
        deferred.push(el);
      }
    });

    if (deferred.length === 0) return undefined;

    if (!('IntersectionObserver' in window)) {
      deferred.forEach((el) => {
        el.classList.remove('reveal-hidden');
        el.classList.add('revealed');
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.setProperty('--reveal-delay', `${Math.min(batchIndex * 45, 220)}ms`);
            el.classList.remove('reveal-hidden');
            el.classList.add('revealed');
            observer.unobserve(el);
            batchIndex += 1;
          }
        });
      },
      { threshold: 0.07 }
    );

    deferred.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeTab]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const handleSelectPubYear = useCallback((year) => {
    setPubYear(year);
    setPubType('all');
    setPubQuery('');
    setActiveTab('publications');
  }, []);

  const handleClearPubYear = useCallback(() => {
    setPubYear(null);
  }, []);

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab onSelectPubYear={handleSelectPubYear} />;
      case 'publications':
        return (
          <PublicationsTab
            pubType={pubType}
            onChangePubType={setPubType}
            pubYear={pubYear}
            onClearPubYear={handleClearPubYear}
            pubQuery={pubQuery}
            onChangePubQuery={setPubQuery}
          />
        );
      case 'projects':
        return (
          <ProjectsTab
            projectFunder={projectFunder}
            onChangeProjectFunder={setProjectFunder}
          />
        );
      case 'teaching':
        return <TeachingServiceTab />;
      case 'news':
        return <NewsTab />;
      default:
        return null;
    }
  };

  return (
    <>
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="container">
        <section
          key={activeTab}
          ref={panelRef}
          className={PANEL_CLASSES[activeTab] || 'tab-panel'}
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
        >
          {renderActiveTabContent()}
        </section>

        <footer className="site-footer">
          {profile.name} · {profile.department} · {profile.university}
        </footer>
      </main>
    </>
  );
}
