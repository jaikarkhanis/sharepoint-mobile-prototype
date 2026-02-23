import NewsCard from '../components/NewsCard';
import { news } from '../data/mockData';
import './NewsScreen.css';

const NewsScreen = () => {
  return (
    <div className="news-screen">
      <div className="news-header">
        <h1 className="news-title">News</h1>
        <div className="news-filter">
          <span className="filter-label">Filter</span>
          <span className="filter-value">All news</span>
        </div>
      </div>

      <div className="news-feed">
        {news.map(item => (
          <NewsCard key={item.id} news={item} />
        ))}
      </div>
    </div>
  );
};

export default NewsScreen;
