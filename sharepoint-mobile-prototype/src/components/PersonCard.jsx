import './PersonCard.css';

const PersonCard = ({ person }) => {
  return (
    <div className="person-card">
      <div className="person-card-main">
        <img src={person.avatar} alt={person.name} className="person-avatar" />
        <div className="person-info">
          <div className="person-name">{person.name}</div>
          <div className="person-title">{person.title}</div>
          {person.recentActivity && (
            <div className="person-activity">{person.recentActivity}</div>
          )}
        </div>
      </div>

      <div className="person-actions">
        <button className="person-action-btn" title="Message">
          <span className="action-icon">💬</span>
        </button>
        <button className="person-action-btn" title="Call">
          <span className="action-icon">📞</span>
        </button>
        <button className="person-action-btn" title="Email">
          <span className="action-icon">✉️</span>
        </button>
      </div>
    </div>
  );
};

export default PersonCard;
