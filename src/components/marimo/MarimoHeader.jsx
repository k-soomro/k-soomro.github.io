import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import styles from './MarimoHeader.module.css';

export default function MarimoHeader({
  sections = [],
  activeSectionId,
  onSelectSection,
  theme = 'light',
  onToggleTheme,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  const handleBrandClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (onSelectSection) {
      onSelectSection(sectionId);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header ref={headerRef} className={styles.header} data-no-print="true">
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.brandBtn}
          onClick={handleBrandClick}
          aria-label="Scroll to top"
        >
          <span className={styles.brandName}>Dr Kamran Soomro</span>
          <span className={styles.brandSubtitle}>
            Associate Professor of AI · UWE Bristol
          </span>
        </button>

        <div className={styles.right}>
          <nav className={styles.desktopNav} aria-label="Dashboard sections">
            {sections.map((section) => {
              const isActive = activeSectionId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  className={`${styles.navLink} ${
                    isActive ? styles.navLinkActive : ''
                  }`}
                  onClick={() => handleSectionClick(section.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {section.navLabel}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            className={styles.themeBtn}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-section-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-section-menu"
          className={styles.mobileMenu}
          aria-label="Mobile sections"
        >
          <div className={styles.mobileMenuInner}>
            {sections.map((section) => {
              const isActive = activeSectionId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  className={`${styles.mobileNavLink} ${
                    isActive ? styles.mobileNavLinkActive : ''
                  }`}
                  onClick={() => handleSectionClick(section.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {section.navLabel}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
