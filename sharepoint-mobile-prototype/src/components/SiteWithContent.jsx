import { useNavigate } from 'react-router-dom';
import './SiteWithContent.css';

const SiteWithContent = ({ site }) => {
  const navigate = useNavigate();

  const handleFolderClick = (e) => {
    e.stopPropagation();
    const siteId = site.name.toLowerCase().replace(/\s+/g, '-');
    navigate(`/library/${siteId}`);
  };

  return (
    <div className="site-with-content">
      <div className="site-with-content-header">
        <img src={site.icon} alt={site.name} className="site-with-content-icon" />
        <div className="site-with-content-info">
          <div className="site-with-content-name">{site.name}</div>
        </div>
        <div className="site-header-actions">
          <button className="site-action-btn" title="Follow">
            <span className="action-icon">{site.isFollowed ? '⭐' : '☆'}</span>
          </button>
          <button className="site-action-btn" onClick={handleFolderClick} title="Open library">
            <span className="action-icon">📁</span>
          </button>
          <button className="site-action-btn" title="Share">
            <span className="action-icon">↗</span>
          </button>
        </div>
      </div>

      {site.recentDocs && site.recentDocs.length > 0 && (
        <div className="site-with-content-docs">
          {site.recentDocs.map((doc, index) => (
            <div key={index} className="site-doc-item">
              <span className="site-doc-icon">{doc.icon || '📄'}</span>
              <div className="site-doc-info">
                <div className="site-doc-title">{doc.title}</div>
                <div className="site-doc-meta">{doc.meta}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SiteWithContent;
