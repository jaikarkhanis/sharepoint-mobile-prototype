import { useNavigate } from 'react-router-dom';
import HamburgerMenu from '../components/HamburgerMenu';
import ReactionBar from '../components/ReactionBar';
import './SitePageScreen.css';

const SitePageScreen = ({ page }) => {
  const navigate = useNavigate();

  if (!page) {
    return (
      <div className="site-page-screen">
        <div className="page-error">Page not found</div>
      </div>
    );
  }

  const isNewsPage = page.type === 'news';

  // Mock navigation items - in real app, these would come from site configuration
  const navigationItems = [
    { label: 'News', onClick: () => console.log('Navigate to News') },
    { label: 'Top resources', onClick: () => console.log('Navigate to Top resources') },
    { label: 'Support services', onClick: () => console.log('Navigate to Support services') },
    { label: 'Policy', onClick: () => console.log('Navigate to Policy') },
    { label: 'My career and benefits', onClick: () => console.log('Navigate to My career and benefits') },
    { label: 'Getting around', onClick: () => console.log('Navigate to Getting around') },
    { label: 'Facilities and food', onClick: () => console.log('Navigate to Facilities and food') },
    { label: 'Travel, expense, and procurement', onClick: () => console.log('Navigate to Travel') }
  ];

  const handleFolderClick = () => {
    // Navigate to document library for this site
    const siteId = page.siteName?.toLowerCase().replace(/\s+/g, '-') || 'microsoft';
    navigate(`/library/${siteId}`);
  };

  return (
    <div className="site-page-screen">
      {/* Site Header - Top header with back button and site name */}
      <div className="site-header">
        <button className="site-back-btn" onClick={() => navigate(-1)}>
          <span>←</span>
        </button>
        <div className="site-name">{page.siteName || 'Microsoft'}</div>
        <button className="site-folder-btn" onClick={handleFolderClick} title="Document Library">
          <span>📁</span>
        </button>
      </div>

      {/* Page Navigation Bar - Nav header with hamburger, page title, menu */}
      <div className="page-nav-bar">
        <HamburgerMenu siteName={page.siteName || 'Microsoft'} navigationItems={navigationItems} />

        <div className="page-nav-title">{page.title}</div>

        <button className="page-menu-btn">
          <span>⋯</span>
        </button>
      </div>

      {/* Page Content */}
      <div className={`page-content ${isNewsPage ? 'with-reaction-bar' : ''}`}>
        {/* Hero Image */}
        {page.heroImage && (
          <div className="page-hero">
            <img src={page.heroImage} alt={page.title} className="page-hero-image" />
          </div>
        )}

        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">{page.title}</h1>

          {page.author && (
            <div className="page-author">
              <img src={page.author.avatar} alt={page.author.name} className="author-avatar" />
              <div className="author-info">
                <div className="author-name">{page.author.name}</div>
                <div className="author-title">{page.author.title}</div>
              </div>
            </div>
          )}
        </div>

        {/* Page Body */}
        <div className="page-body">
          {page.body || (
            <p>
              As part of the broader MIRA initiative, our team—previously SPO Networking and now
              Document Enrichments—partnered closely with the Exchange CAFÉ team to deliver the
              Content Caching feature. This capability plays a critical role in enabling L7 proxy
              active-active resiliency between CAFÉ and SPO. By caching content at the edge, we
              reduce latency and improve the user experience for customers accessing SharePoint
              content through CAFÉ.
            </p>
          )}
        </div>
      </div>

      {/* Reaction Bar (only for news pages) */}
      {isNewsPage && page.reactions && <ReactionBar reactions={page.reactions} />}
    </div>
  );
};

export default SitePageScreen;
