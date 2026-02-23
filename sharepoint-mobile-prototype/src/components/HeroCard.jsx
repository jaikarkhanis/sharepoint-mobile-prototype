import { useNavigate } from 'react-router-dom';
import './HeroCard.css';

const HeroCard = ({ content }) => {
  const navigate = useNavigate();

  const handleCardClick = (e) => {
    // Don't navigate if clicking on action buttons
    if (e.target.closest('.hero-action-btn')) {
      return;
    }
    navigate('/page/page-cafe-content-caching');
  };

  return (
    <div className="hero-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <img src={content.thumbnail} alt="" className="hero-image" />
      <div className="hero-content">
        <div className="hero-badge">{content.site}</div>
        <h2 className="hero-title">{content.title}</h2>
        <div className="hero-meta">
          <span className="hero-author">{content.author}</span>
          <span className="hero-time"> • {content.postedTime}</span>
        </div>
      </div>
      <div className="hero-actions">
        <button className="hero-action-btn">
          <span className="action-icon">👍</span>
          <span className="action-count">124</span>
        </button>
        <button className="hero-action-btn">
          <span className="action-icon">💬</span>
          <span className="action-count">18</span>
        </button>
        <button className="hero-action-btn">
          <span className="action-icon">↗</span>
        </button>
        <button className="hero-action-btn">
          <span className="action-icon">🔖</span>
        </button>
        <div className="hero-views">
          <span className="view-icon">👁</span>
          <span className="view-count">342</span>
        </div>
      </div>
    </div>
  );
};

export default HeroCard;
