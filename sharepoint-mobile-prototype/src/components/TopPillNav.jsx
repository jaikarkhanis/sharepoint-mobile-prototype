import './TopPillNav.css';

const TopPillNav = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'discover', label: 'Overview' },
    { id: 'sites', label: 'Sites' },
    { id: 'files', label: 'Files' },
    { id: 'news', label: 'News' },
    { id: 'people', label: 'People' }
  ];

  return (
    <nav className="top-pill-nav">
      <div className="pill-nav-container">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`pill-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default TopPillNav;
