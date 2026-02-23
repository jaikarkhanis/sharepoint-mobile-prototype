import { useState, useEffect } from 'react';
import './HamburgerMenu.css';

const HamburgerMenu = ({ siteName, navigationItems = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});

  const openMenu = () => {
    setIsOpen(true);
  };

  const closeMenu = () => {
    setIsOpen(false);
    // Reset expanded sections when menu closes
    setExpandedSections({});
  };

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Close menu on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        closeMenu();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      <button className="hamburger-btn" onClick={openMenu} title="Menu">
        <span className="hamburger-icon">☰</span>
      </button>

      {isOpen && (
        <>
          {/* Overlay - clicking dismisses the menu */}
          <div className="menu-overlay" onClick={closeMenu} />

          {/* Menu panel */}
          <div className="hamburger-menu">
            <div className="menu-content">
              {/* Group items into sections - first item is expandable section */}
              <div className="menu-section">
                <button
                  className="menu-section-header"
                  onClick={() => toggleSection('main')}
                >
                  <div className="menu-section-icon">
                    <span>{siteName === 'Microsoft' ? '🏠' : '📁'}</span>
                  </div>
                  <span className="menu-section-label">{siteName || 'Microsoft'}</span>
                  <span className={`menu-section-chevron ${expandedSections['main'] ? 'expanded' : ''}`}>›</span>
                </button>

                {expandedSections['main'] && (
                  <div className="menu-subitems">
                    {navigationItems.map((item, index) => (
                      <button
                        key={index}
                        className="menu-subitem"
                        onClick={() => {
                          item.onClick?.();
                          closeMenu();
                        }}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional sections */}
              <div className="menu-section">
                <button className="menu-item" onClick={closeMenu}>
                  <div className="menu-section-icon">
                    <span>📊</span>
                  </div>
                  <span className="menu-item-label">ODSP Hub</span>
                  <span className="menu-section-chevron">›</span>
                </button>
              </div>

              <div className="menu-section">
                <button className="menu-item" onClick={closeMenu}>
                  <div className="menu-section-icon">
                    <span>🏠</span>
                  </div>
                  <span className="menu-item-label">Microsoft</span>
                  <span className="menu-section-chevron">›</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default HamburgerMenu;
