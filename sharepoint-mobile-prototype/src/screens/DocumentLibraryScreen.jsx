import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './DocumentLibraryScreen.css';

const DocumentLibraryScreen = () => {
  const navigate = useNavigate();
  const { siteId, folderId } = useParams();
  const [sortBy, setSortBy] = useState('name');

  // Mock data - would come from props or API in real app
  const siteName = 'Microsoft';
  const siteIcon = '🏠';

  // Top-level folders for site
  const topLevelFolders = [
    { id: 'bayarea', name: 'BayArea', icon: '📁' },
    { id: 'copilot', name: 'Copilot', icon: '📁' },
    { id: 'documents', name: 'Documents', icon: '📁' },
    { id: 'media', name: 'Media', icon: '📁' }
  ];

  // Folder contents (when inside a folder)
  const folderContents = {
    documents: {
      name: 'Documents',
      items: [
        { id: '1', name: 'Atlanta', type: 'folder', modified: 'Modified 5 February 2021', size: '20.94 GB' },
        { id: '2', name: 'Downloads', type: 'folder', modified: 'Modified 9 March 2021', size: '37.2 MB' },
        { id: '3', name: 'ECP', type: 'folder', modified: 'Modified 2 November 2023', size: '154 KB' },
        { id: '4', name: 'IDC FY26 H2 Checkpoint', type: 'file', fileType: 'pptx', modified: 'Modified 10 February 2026', size: '7 MB' },
        { id: '5', name: 'Q4 Results', type: 'file', fileType: 'xlsx', modified: 'Modified 8 February 2026', size: '2.3 MB' },
        { id: '6', name: 'Sweden', type: 'folder', modified: 'Modified 29 April 2020', size: '23.89 GB' }
      ]
    },
    bayarea: {
      name: 'BayArea',
      items: [
        { id: '7', name: 'Team Photos', type: 'folder', modified: 'Modified 15 January 2026', size: '120 MB' },
        { id: '8', name: 'Meeting Notes.docx', type: 'file', fileType: 'docx', modified: 'Modified 12 February 2026', size: '45 KB' }
      ]
    },
    copilot: {
      name: 'Copilot',
      items: [
        { id: '9', name: 'Product Roadmap.pptx', type: 'file', fileType: 'pptx', modified: 'Modified 14 February 2026', size: '12 MB' },
        { id: '10', name: 'User Research', type: 'folder', modified: 'Modified 1 February 2026', size: '340 MB' }
      ]
    },
    media: {
      name: 'Media',
      items: [
        { id: '11', name: 'Brand Guidelines.pdf', type: 'file', fileType: 'pdf', modified: 'Modified 5 February 2026', size: '8.5 MB' },
        { id: '12', name: 'Video Assets', type: 'folder', modified: 'Modified 20 January 2026', size: '2.1 GB' }
      ]
    }
  };

  const isTopLevel = !folderId;
  const currentFolder = folderId ? folderContents[folderId] : null;

  const handleFolderClick = (folder) => {
    if (isTopLevel) {
      navigate(`/library/${siteId}/${folder.id}`);
    } else {
      // Navigate deeper into subfolder
      navigate(`/library/${siteId}/${folderId}/${folder.id}`);
    }
  };

  const handleFileClick = (file) => {
    navigate(`/preview/${siteId}/${folderId}/${file.id}`);
  };

  const handleItemClick = (item) => {
    if (item.type === 'folder') {
      handleFolderClick(item);
    } else if (item.type === 'file') {
      handleFileClick(item);
    }
  };

  const getFileIcon = (fileType) => {
    const icons = {
      docx: '📄',
      pptx: '📊',
      xlsx: '📈',
      pdf: '📕'
    };
    return icons[fileType] || '📄';
  };

  const handleItemMenu = (e, item) => {
    e.stopPropagation();
    console.log('Item menu clicked:', item);
  };

  return (
    <div className="document-library-screen">
      {/* Header */}
      <div className="library-header">
        <button className="library-back-btn" onClick={() => navigate(-1)}>
          <span>←</span>
        </button>

        {isTopLevel ? (
          <button className="library-share-btn">
            <span>⎋</span>
          </button>
        ) : (
          <button className="library-menu-btn">
            <span>⋯</span>
          </button>
        )}
      </div>

      {/* Site/Folder Info */}
      {isTopLevel ? (
        <div className="library-site-info">
          <div className="library-site-icon">{siteIcon}</div>
          <div className="library-site-name">{siteName}</div>
        </div>
      ) : (
        <div className="library-folder-header">
          <h1 className="library-folder-title">{currentFolder?.name}</h1>
          <div className="library-folder-subtitle">{siteName}</div>
        </div>
      )}

      {/* Sorting/Filter Controls (only in folder view) */}
      {!isTopLevel && (
        <div className="library-controls">
          <button className="library-sort-btn">
            <span className="sort-icon">↓</span>
            <span className="sort-label">Name</span>
            <span className="sort-chevron">∨</span>
          </button>

          <div className="library-actions">
            <button className="library-select-btn">Select</button>
            <button className="library-filter-btn">
              <span>⚙</span>
            </button>
          </div>
        </div>
      )}

      {/* Folder/File List */}
      <div className="library-content">
        {isTopLevel ? (
          // Top-level folders
          <div className="library-folder-list">
            {topLevelFolders.map(folder => (
              <button
                key={folder.id}
                className="library-folder-item"
                onClick={() => handleFolderClick(folder)}
              >
                <span className="folder-icon">{folder.icon}</span>
                <span className="folder-name">{folder.name}</span>
                <span className="folder-chevron">›</span>
              </button>
            ))}
          </div>
        ) : (
          // Folder contents with metadata
          <div className="library-items-list">
            {currentFolder?.items.map(item => (
              <div
                key={item.id}
                className="library-item"
                onClick={() => handleItemClick(item)}
              >
                <div className="item-icon">
                  <span className="icon-base">
                    {item.type === 'folder' ? '📁' : getFileIcon(item.fileType)}
                  </span>
                  {item.type === 'folder' && <span className="icon-badge">👥</span>}
                </div>

                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  <div className="item-meta">{item.modified} · {item.size}</div>
                </div>

                <button
                  className="item-menu-btn"
                  onClick={(e) => handleItemMenu(e, item)}
                >
                  <span>⋯</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="library-search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search Your Files"
          className="search-input"
        />
      </div>

      {/* FAB (only in folder view) */}
      {!isTopLevel && (
        <button className="library-fab">
          <span>+</span>
        </button>
      )}
    </div>
  );
};

export default DocumentLibraryScreen;
