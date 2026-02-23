import { useNavigate } from 'react-router-dom';
import './SiteCard.css';

const SiteCard = ({ site, showActivity = false }) => {
  const navigate = useNavigate();

  const handleCardClick = (e) => {
    // Don't navigate if clicking on star or folder button
    if (e.target.closest('.site-star') || e.target.closest('.site-folder')) {
      return;
    }
    // Navigate to site home page - for now using a placeholder
    // In a real app, each site would have its own home page
    navigate(`/page/site-${site.id}`);
  };

  const handleFolderClick = (e) => {
    e.stopPropagation();
    const siteId = site.name.toLowerCase().replace(/\s+/g, '-');
    navigate(`/library/${siteId}`);
  };

  return (
    <div className="site-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="site-header">
        <img src={site.icon} alt={site.name} className="site-icon" />
        <div className="site-info">
          <div className="site-name">{site.name}</div>
          <div className="site-description">{site.description}</div>
        </div>
        <div className="site-header-actions">
          <button className="site-folder" onClick={handleFolderClick} title="Document Library">
            📁
          </button>
          <button className="site-star">{site.isFollowed ? '⭐' : '☆'}</button>
        </div>
      </div>
      {showActivity && site.recentActivity && (
        <div className="site-activity">
          <div className="activity-label">Recent:</div>
          <div className="activity-text">{site.recentActivity}</div>
        </div>
      )}
    </div>
  );
};

export default SiteCard;
