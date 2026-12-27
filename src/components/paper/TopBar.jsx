import { profile } from '../../data/content';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'publications', label: 'Publications' },
  { id: 'projects', label: 'Projects' },
  { id: 'teaching', label: 'Teaching & Service' },
  { id: 'news', label: 'News' },
];

export default function TopBar({ activeTab, onSelectTab, theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>{profile.name}</span>
        </div>

        <nav className="nav-center" aria-label="Primary sections">
          <div className="segmented-tabs" role="tablist">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                className="seg-tab"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                onClick={() => onSelectTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="topbar-actions">
          <button
            className="quiet-btn"
            id="theme-toggle"
            type="button"
            aria-label="Toggle color theme"
            onClick={onToggleTheme}
          >
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
