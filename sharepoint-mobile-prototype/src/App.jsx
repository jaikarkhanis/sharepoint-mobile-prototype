import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import { useState } from 'react';
import AppHeader from './components/AppHeader';
import SearchBar from './components/SearchBar';
import TopPillNav from './components/TopPillNav';
import DiscoverScreen from './screens/DiscoverScreen';
import SitesScreen from './screens/SitesScreen';
import FilesScreen from './screens/FilesScreen';
import NewsScreen from './screens/NewsScreen';
import PeopleScreen from './screens/PeopleScreen';
import SitePageScreen from './screens/SitePageScreen';
import DocumentLibraryScreen from './screens/DocumentLibraryScreen';
import FilePreviewScreen from './screens/FilePreviewScreen';
import { pages } from './data/mockData';
import './App.css';

// Main navigation component (L1 screens)
function MainLayout() {
  const [activeTab, setActiveTab] = useState('discover');

  const renderScreen = () => {
    switch (activeTab) {
      case 'discover':
        return <DiscoverScreen />;
      case 'sites':
        return <SitesScreen />;
      case 'files':
        return <FilesScreen />;
      case 'news':
        return <NewsScreen />;
      case 'people':
        return <PeopleScreen />;
      default:
        return <DiscoverScreen />;
    }
  };

  return (
    <>
      <AppHeader />
      <SearchBar />
      <TopPillNav activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="screen-container">
        {renderScreen()}
      </div>
    </>
  );
}

// L2 page wrapper component
function PageWrapper() {
  const { pageId } = useParams();
  const page = pages[pageId];

  return <SitePageScreen page={page} />;
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          {/* L1 Screens (Main Navigation) */}
          <Route path="/" element={<MainLayout />} />

          {/* L2 Screens (Detail Pages) */}
          <Route path="/page/:pageId" element={<PageWrapper />} />

          {/* Document Library Screens */}
          <Route path="/library/:siteId" element={<DocumentLibraryScreen />} />
          <Route path="/library/:siteId/:folderId" element={<DocumentLibraryScreen />} />

          {/* File Preview Screen */}
          <Route path="/preview/:siteId/:folderId/:fileId" element={<FilePreviewScreen />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
