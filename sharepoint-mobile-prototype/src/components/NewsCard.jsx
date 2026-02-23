import { useNavigate } from 'react-router-dom';
import './NewsCard.css';

const NewsCard = ({ news }) => {
  const navigate = useNavigate();

  const handleCardClick = (e) => {
    // Don't navigate if clicking on action buttons
    if (e.target.closest('.news-action-btn')) {
      return;
    }
    navigate(`/page/news-${news.id}`);
  };

  return (
    <div className="news-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="news-badge">{news.siteBadge}</div>

      <div className="news-card-main">
        <div className="news-card-content">
          <h3 className="news-card-title">{news.title}</h3>
          <div className="news-source">
            {news.source} <span className="external-link-icon">↗</span>
          </div>
          <div className="news-time">{news.publishedDate}</div>
        </div>

        <img src={news.thumbnail} alt="" className="news-thumbnail" />
      </div>

      <div className="news-actions">
        <button className="news-action-btn">
          <span className="action-icon">👍</span>
          <span className="action-count">{news.likeCount || 0}</span>
        </button>
        <button className="news-action-btn">
          <span className="action-icon">💬</span>
          <span className="action-count">{news.commentCount || 0}</span>
        </button>
        <button className="news-action-btn">
          <span className="action-icon">↗</span>
        </button>
        <button className="news-action-btn">
          <span className="action-icon">📌</span>
        </button>
        <div className="news-views">
          <span className="view-icon">👁</span>
          <span className="view-count">{news.viewCount}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
