import './TrendingCard.css';

const TrendingCard = ({ item }) => {
  const getIcon = () => {
    if (item.type === 'site') return item.icon;
    const icons = {
      docx: '📄',
      pptx: '📊',
      xlsx: '📈',
      pdf: '📕'
    };
    return icons[item.type] || '📄';
  };

  return (
    <div className="trending-card">
      {item.type === 'site' ? (
        <img src={getIcon()} alt="" className="trending-card-icon" />
      ) : (
        <div className="trending-card-icon-text">{getIcon()}</div>
      )}
      <div className="trending-card-content">
        <div className="trending-card-title">{item.title}</div>
        <div className="trending-card-meta">{item.subtitle}</div>
      </div>
    </div>
  );
};

export default TrendingCard;
