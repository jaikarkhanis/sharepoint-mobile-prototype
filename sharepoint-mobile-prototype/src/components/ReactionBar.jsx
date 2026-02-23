import './ReactionBar.css';

const ReactionBar = ({ reactions }) => {
  const { likeCount = 0, commentCount = 0, viewCount = 0, isLiked = false, isBookmarked = false } = reactions || {};

  return (
    <div className="reaction-bar">
      <button className={`reaction-btn ${isLiked ? 'active' : ''}`} title="Like">
        <span className="reaction-icon">👍</span>
        {likeCount > 0 && <span className="reaction-count">{likeCount}</span>}
      </button>

      <button className="reaction-btn" title="Comment">
        <span className="reaction-icon">💬</span>
        {commentCount > 0 && <span className="reaction-count">{commentCount}</span>}
      </button>

      <button className="reaction-btn" title="Share">
        <span className="reaction-icon">↗</span>
      </button>

      <button className={`reaction-btn ${isBookmarked ? 'active' : ''}`} title="Bookmark">
        <span className="reaction-icon">🔖</span>
      </button>

      <div className="reaction-views">
        <span className="reaction-view-icon">👁</span>
        <span className="reaction-view-count">{viewCount}</span>
      </div>
    </div>
  );
};

export default ReactionBar;
