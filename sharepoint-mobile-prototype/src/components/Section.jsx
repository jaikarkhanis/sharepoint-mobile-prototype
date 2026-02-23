import './Section.css';

const Section = ({ title, showMore = false, children }) => {
  return (
    <div className="section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {showMore && <button className="see-more">See all</button>}
      </div>
      <div className="section-content">
        {children}
      </div>
    </div>
  );
};

export default Section;
